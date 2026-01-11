export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  basePrice: number;
  description: string;
  features: string[];
  image: string;
  colors: Color[];
  engravingOptions: EngravingOption[];
  minQuantity: number;
  maxQuantity: number;
}

export interface Color {
  id: string;
  name: string;
  hexCode: string;
}

export interface EngravingOption {
  id: string;
  name: string;
  position: 'cap' | 'body' | 'clip';
  method: 'laser' | 'print' | 'emboss';
  pricePerUnit: number;
  maxCharacters: number;
  availableFonts: string[];
  availableColors: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: Color;
  engraving?: {
    option: EngravingOption;
    text: string;
    font: string;
    color: string;
  };
}

export interface Quote {
  items: CartItem[];
  subtotal: number;
  engravingCost: number;
  tax: number;
  total: number;
  estimatedDelivery: string;
}
