
import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FusionResult } from '../../models/fusion-result.model';

@Component({
  selector: 'app-results-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './results-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultsPanelComponent {
  result = input<FusionResult | null>();
  isLoading = input.required<boolean>();
  loadingMessage = input.required<string>();

  close = output<void>();
  reset = output<void>();
  refine = output<string>();

  refinementText = signal('');

  constructor(private sanitizer: DomSanitizer) {}

  submitRefinement() {
    if (this.refinementText().trim()) {
      this.refine.emit(this.refinementText());
      this.refinementText.set('');
    }
  }
  
  getRiskColor(level: 'HIGH' | 'MEDIUM' | 'LOW'): string {
    switch (level) {
      case 'HIGH': return 'bg-red-500/20 text-red-400';
      case 'MEDIUM': return 'bg-yellow-500/20 text-yellow-400';
      case 'LOW': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  }
  
  sanitizeHtml(html: string | undefined): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html || '');
  }
}
