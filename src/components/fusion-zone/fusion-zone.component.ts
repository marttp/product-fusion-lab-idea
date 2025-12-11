
import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-fusion-zone',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fusion-zone.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FusionZoneComponent {
  products = input.required<Product[]>();
  
  productDropped = output<void>();
  productRemoved = output<string>();
  generateClicked = output<void>();

  isDragOver = signal(false);

  handleDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  handleDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(false);
  }

  handleDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(false);
    this.productDropped.emit();
  }

  removeProduct(event: MouseEvent, productId: string) {
    event.stopPropagation();
    this.productRemoved.emit(productId);
  }
}
