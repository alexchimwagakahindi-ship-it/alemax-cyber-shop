
export type UserRole = 'customer' | 'admin';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  phone?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'ready' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  user_id: string;
  type: 'jersey' | 'printing' | 'cyber';
  status: OrderStatus;
  total_price: number;
  details: any;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'football' | 'basketball' | 'custom';
  price: number;
  image_url: string;
  description: string;
}

export interface Booking {
  id: string;
  user_id: string;
  station: 'PS4' | 'PS5';
  start_time: string;
  duration: number; // in hours
  status: 'confirmed' | 'cancelled' | 'completed';
}

export interface Game {
  id: string;
  title: string;
  platform: 'PS4' | 'PS5' | 'Both';
  image_url: string;
}
