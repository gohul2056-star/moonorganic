export type Category =
  | 'All'
  | 'Organic Skincare'
  | 'Handmade Soaps'
  | 'Hair Care'
  | 'Natural Beauty'
  | 'Herbal Products';

export type BottleShape = 'pump' | 'jar' | 'dropper' | 'tube' | 'soap' | 'spray' | 'pouch';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'All'>;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shape: BottleShape;
  accentColor: string;
  volume: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  usage: string;
  specifications: Record<string, string>;
  reviews: ProductReview[];
  inStock: boolean;
  bestseller?: boolean;
  videoUrl?: string;
}

export interface SocialLinks {
  instagram: string;
  youtube: string;
  facebook: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
  type: 'Home' | 'Work' | 'Other';
  isDefault?: boolean;
}

export type OrderStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  couponCode?: string;
  paymentMethod: 'COD' | 'UPI' | 'Online (Demo)';
  address: Address;
  status: OrderStatus;
  estimatedDelivery: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  image: string;
}
