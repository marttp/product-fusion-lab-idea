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
        class="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-green-500 cursor-grab transition-all duration-200 ease-in-out hover:shadow-lg active:cursor-grabbing transform hover:-translate-y-1"
        [class.hover:shadow-green-500/10]="p.mainCategory === 'PROFIT_CENTER'"
        [class.hover:shadow-gray-500/10]="p.mainCategory === 'COST_CENTER'"
        [class.border-l-4]="true"
        [class.border-l-green-400]="p.mainCategory === 'PROFIT_CENTER'"
        [class.border-l-gray-600]="p.mainCategory === 'COST_CENTER'"
        >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center space-x-2 flex-wrap">
               <span class="px-2 py-1 text-xs font-semibold rounded-full mb-1"
                  [style.background-color]="p.color + '30'" 
                  [style.color]="p.color">
                {{ p.category }}
              </span>
              <span class="px-2 py-1 text-xs font-semibold rounded-full mb-1"
                    [class]="customerTypeStyles()[p.customerType].bg"
                    [class]="customerTypeStyles()[p.customerType].text">
                {{ customerTypeStyles()[p.customerType].icon }} {{ p.customerType.replace('_', '-') }}
              </span>
            </div>
            <h3 class="font-bold text-white mt-2">{{ p.name }}</h3>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </div>
        <p class="text-sm text-gray-400 mt-2 line-clamp-2">{{ p.description }}</p>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  product = input.required<Product>();

  customerTypeStyles = computed(() => {
    return {
      'CUSTOMER_FACING': { icon: '🔵', bg: 'bg-blue-500/20', text: 'text-blue-300' },
      'INTERNAL': { icon: '🟠', bg: 'bg-orange-500/20', text: 'text-orange-300' },
      'HYBRID': { icon: '🟣', bg: 'bg-purple-500/20', text: 'text-purple-300' }
    }
  });
}