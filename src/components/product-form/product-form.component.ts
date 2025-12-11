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

  newProduct: Omit<Product, 'id' | 'color' | 'keyFeatures'> & { keyFeatures: string } = {
    name: '',
    description: '',
    keyFeatures: '',
    coreDataAssets: '',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
  };
  
  private colors = ['#22d3ee', '#34d399', '#f87171', '#fbbf24', '#a78bfa', '#f472b6'];

  submitForm() {
    if (!this.newProduct.name) return;
    
    const product: Product = {
      ...this.newProduct,
      id: `prod_${Date.now()}`,
      keyFeatures: this.newProduct.keyFeatures.split(',').map(f => f.trim()),
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
    };
    this.productAdded.emit(product);
  }
}