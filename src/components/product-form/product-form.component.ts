import { Component, ChangeDetectionStrategy, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormComponent {
  productAdded = output<Product>();
  formClosed = output<void>();

  // FIX: The previous type created an impossible `string & string[]` intersection for `keyFeatures`.
  // It's corrected by omitting `keyFeatures` from `Product` and adding it back as a `string`.
  newProduct: Omit<Product, 'id' | 'color' | 'keyFeatures'> & { keyFeatures: string } = {
    name: '',
    description: '',
    targetCustomer: '',
    keyFeatures: '',
    coreDataAssets: '',
    category: '',
    // FIX: Initialize missing properties `mainCategory` and `customerType` to resolve the type error.
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
  };
  
  private colors = ['#22d3ee', '#34d399', '#f87171', '#fbbf24', '#a78bfa', '#f472b6'];

  submitForm() {
    if (!this.newProduct.name || !this.newProduct.category) return;
    
    const product: Product = {
      ...this.newProduct,
      id: `prod_${Date.now()}`,
      keyFeatures: this.newProduct.keyFeatures.split(',').map(f => f.trim()),
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
    };
    this.productAdded.emit(product);
  }
}
