import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (product(); as p) {
      <div 
        class="relative bg-gray-800 p-4 rounded-lg border hover:border-green-500 transition-all duration-200 ease-in-out transform"
        [class.cursor-grab]="!isMobile()"
        [class.active:cursor-grabbing]="!isMobile()"
        [class.cursor-pointer]="isMobile()"
        [class.hover:-translate-y-1]="!isMobile()"
        [class.border-blue-500]="isSelected()"
        [class.scale-105]="isSelected()"
        [class.shadow-lg]="isSelected()"
        [class.shadow-blue-500/20]="isSelected()"
        [class.border-gray-700]="!isSelected()"
        [class.opacity-50]="isMobile() && !isSelected() && fusionProductsCount() === 3"
        >
        
        @if(isMobile()) {
          <div class="absolute top-3 right-3 h-6 w-6 rounded-full flex items-center justify-center transition-all duration-200 pointer-events-none"
            [class.bg-blue-500]="isSelected()"
            [class.border-2]="!isSelected()"
            [class.border-gray-500]="!isSelected()">
            @if(isSelected()) {
               <span class="font-bold text-sm text-white">{{ selectionIndex() + 1 }}</span>
            }
          </div>
        }

        <div class="flex items-start justify-between">
          <div class="flex-1" [class.pr-8]="isMobile()">
            <div class="flex items-center space-x-2 flex-wrap">
               <span class="px-2 py-1 text-xs font-semibold rounded-full mb-1"
                  [class]="mainCategoryStyles()[p.mainCategory].bg"
                  [class]="mainCategoryStyles()[p.mainCategory].text">
                {{ mainCategoryStyles()[p.mainCategory].label }}
              </span>
              <span class="px-2 py-1 text-xs font-semibold rounded-full mb-1"
                    [class]="customerTypeStyles()[p.customerType].bg"
                    [class]="customerTypeStyles()[p.customerType].text">
                {{ customerTypeStyles()[p.customerType].label }}
              </span>
            </div>
            <h3 class="font-bold text-white mt-2">{{ p.name }}</h3>
          </div>
           @if(!isMobile()) {
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
           }
        </div>
        <p class="text-sm text-gray-400 mt-2 line-clamp-2">{{ p.description }}</p>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  product = input.required<Product>();
  isSelected = input(false);
  selectionIndex = input(-1);
  isMobile = input(false);
  fusionProductsCount = input(0);

  mainCategoryStyles = computed(() => {
    return {
      'PROFIT_CENTER': { label: 'PROFIT', bg: 'bg-green-500/20', text: 'text-green-300' },
      'COST_CENTER': { label: 'COST', bg: 'bg-gray-500/20', text: 'text-gray-300' }
    }
  });

  customerTypeStyles = computed(() => {
    return {
      'CUSTOMER_FACING': { label: 'Customer', bg: 'bg-blue-500/20', text: 'text-blue-300' },
      'INTERNAL': { label: 'Internal', bg: 'bg-orange-500/20', text: 'text-orange-300' },
      'HYBRID': { label: 'Hybrid', bg: 'bg-purple-500/20', text: 'text-purple-300' }
    }
  });
}