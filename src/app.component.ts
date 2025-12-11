import { Component, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from './models/product.model';
import { FusionResult } from './models/fusion-result.model';
import { GeminiService } from './services/gemini.service';

import { ProductCardComponent } from './components/product-card/product-card.component';
import { FusionZoneComponent } from './components/fusion-zone/fusion-zone.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ResultsPanelComponent } from './components/results-panel/results-panel.component';
import { initialProducts } from './data/initial-products';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    ProductCardComponent,
    FusionZoneComponent,
    ProductFormComponent,
    ResultsPanelComponent
  ]
})
export class AppComponent {
  products = signal<Product[]>(initialProducts);
  fusionProducts = signal<Product[]>([]);
  fusionResult = signal<FusionResult | null>(null);
  
  isLoading = signal(false);
  loadingMessage = signal('');
  
  showProductForm = signal(false);
  showResultsPanel = signal(false);

  draggedProductId = signal<string | null>(null);

  mainCategoryFilter = signal<'ALL' | 'PROFIT_CENTER' | 'COST_CENTER'>('ALL');
  customerTypeFilter = signal<'ALL' | 'CUSTOMER_FACING' | 'INTERNAL' | 'HYBRID'>('ALL');

  availableProducts = computed(() => {
    const fusionIds = this.fusionProducts().map(p => p.id);
    return this.products().filter(p => !fusionIds.includes(p.id));
  });

  filteredProducts = computed(() => {
    let products = this.availableProducts();

    const mainCatFilter = this.mainCategoryFilter();
    if (mainCatFilter !== 'ALL') {
      products = products.filter(p => p.mainCategory === mainCatFilter);
    }

    const customerType = this.customerTypeFilter();
    if (customerType !== 'ALL') {
      products = products.filter(p => p.customerType === customerType);
    }
    
    return products;
  });

  groupedProducts = computed(() => {
    const products = this.filteredProducts();
    const profitCenter = products.filter(p => p.mainCategory === 'PROFIT_CENTER');
    const costCenter = products.filter(p => p.mainCategory === 'COST_CENTER');
    
    const groups: { name: string; products: Product[] }[] = [];
    if (this.mainCategoryFilter() === 'ALL' || this.mainCategoryFilter() === 'PROFIT_CENTER') {
      if (profitCenter.length > 0) {
          groups.push({ name: 'PROFIT CENTER', products: profitCenter });
      }
    }
    if (this.mainCategoryFilter() === 'ALL' || this.mainCategoryFilter() === 'COST_CENTER') {
      if (costCenter.length > 0) {
          groups.push({ name: 'COST CENTER', products: costCenter });
      }
    }
    return groups;
  });

  private loadingMessages = [
    "Analyzing market gaps...",
    "Identifying strategic synergies...",
    "Projecting emergent value...",
    "Evaluating competitive moats...",
    "Assessing execution risks...",
    "Synthesizing go-to-market strategy..."
  ];
  private loadingInterval: any;

  constructor(private geminiService: GeminiService) {
     effect(() => {
      if (this.isLoading()) {
        let i = 0;
        this.loadingMessage.set(this.loadingMessages[i]);
        this.loadingInterval = setInterval(() => {
          i = (i + 1) % this.loadingMessages.length;
          this.loadingMessage.set(this.loadingMessages[i]);
        }, 2500);
      } else {
        clearInterval(this.loadingInterval);
      }
    });
  }

  handleDragStart(productId: string) {
    this.draggedProductId.set(productId);
  }

  handleProductDrop() {
    const productId = this.draggedProductId();
    if (productId && this.fusionProducts().length < 3) {
      const product = this.products().find(p => p.id === productId);
      if (product && !this.fusionProducts().some(p => p.id === productId)) {
        this.fusionProducts.update(current => [...current, product]);
      }
    }
    this.draggedProductId.set(null);
  }

  removeProductFromFusion(productId: string) {
    this.fusionProducts.update(products => products.filter(p => p.id !== productId));
  }

  addProduct(product: Product) {
    this.products.update(products => [...products, product]);
    this.showProductForm.set(false);
  }

  async generateFusion() {
    if (this.fusionProducts().length < 2) return;
    
    this.isLoading.set(true);
    this.showResultsPanel.set(true);
    this.fusionResult.set(null);

    try {
      const result = await this.geminiService.generateFusion(this.fusionProducts());
      this.fusionResult.set(result);
    } catch (error) {
      console.error('Error generating fusion:', error);
      // You could set an error state here to show in the UI
      this.fusionResult.set({
        productName: 'Error',
        tagline: 'Could not generate fusion.',
        executiveSummary: 'An error occurred while communicating with the AI. Please check the console for details and try again.',
        whatItIs: '',
        strategicAnalysis: [],
        inheritedDna: [],
        targetMarket: { segments: [], customerOverlap: 'LOW', overlapReasoning: '' },
        competitiveLandscape: [],
        riskAssessment: [],
        goToMarketAngle: '',
        nextSteps: [],
        confidenceScore: { market: 0, strategic: 0, execution: 0, overall: 0, justification: '' },
        fusionType: 'ERROR',
        diagram: ''
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  async refineFusion(refinementPrompt: string) {
    if (!this.fusionResult() || this.fusionProducts().length === 0) return;

    this.isLoading.set(true);
    const currentResult = this.fusionResult();
    this.fusionResult.set(null); // Clear previous result while loading new one

    try {
      // For refinement, we'll just call the main generation function again with a refined prompt
      // A more advanced implementation would use a chat history
      const refinedPrompt = `Based on the previous fusion idea, refine it with this feedback: "${refinementPrompt}"`;
      const result = await this.geminiService.generateFusion(this.fusionProducts(), refinedPrompt);
      this.fusionResult.set(result);
    } catch (error) {
       console.error('Error refining fusion:', error);
       this.fusionResult.set(currentResult); // Restore old result on error
    } finally {
        this.isLoading.set(false);
    }
  }
  
  resetFusion() {
    this.fusionProducts.set([]);
    this.fusionResult.set(null);
    this.showResultsPanel.set(false);
  }
}