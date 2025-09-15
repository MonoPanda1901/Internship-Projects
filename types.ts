export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  images: string[];
  rating: number;
  description: string;
  specs: { key: string; value: string }[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  bgColor?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}