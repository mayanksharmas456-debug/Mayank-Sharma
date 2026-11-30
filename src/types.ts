export type PageRoute =
  | 'home'
  | 'menu'
  | 'services'
  | 'about'
  | 'reviews'
  | 'why-us'
  | 'contact'
  | 'order-online'
  | 'checkout'
  | 'design-system';

export type MenuCategory =
  | 'All Items'
  | 'Coffee & Tea'
  | 'Breads'
  | 'Cakes'
  | 'Pastries'
  | 'Sandwiches'
  | 'Snacks'
  | 'Desserts'
  | 'Cold Beverages';

export interface Product {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Items'>;
  description: string;
  price: number;
  image: string;
  dietary: 'Eggless' | 'Contains Egg' | 'Vegan Option';
  isBestSeller?: boolean;
  prepNote?: string;
}

export interface FeaturedCategory {
  id: string;
  title: string;
  subtitle: string;
  targetCategory: MenuCategory;
  itemCountLabel: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  ctaLabel: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  date: string;
  orderedItem: string;
  comment: string;
  initials: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  fulfilmentType: 'delivery' | 'takeaway';
  address?: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  items: CartItem[];
  subtotal: number;
  gst: number;
  deliveryFee: number;
  total: number;
  placedAt: string;
  estimatedTime: string;
}
