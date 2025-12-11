export interface Product {
  id: string;
  name: string;
  description: string;
  keyFeatures: string[];
  coreDataAssets: string;
  color: string;
  mainCategory: 'PROFIT_CENTER' | 'COST_CENTER';
  customerType: 'CUSTOMER_FACING' | 'INTERNAL' | 'HYBRID';
}
