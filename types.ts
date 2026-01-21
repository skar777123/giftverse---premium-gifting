export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type PageView = 'HOME' | 'SHOP' | 'DETAILS';

export interface UserPreferences {
  recipientRelation: string;
  age: string;
  interests: string;
  budget: string;
}

export interface AiSuggestion {
  productName: string;
  reason: string;
  suggestedCategory: string;
}