export interface Profile {
  id: string;
  username: string;
  full_name: string;
  email: string;
  role: 'user' | 'admin';
  avatar_url?: string;
  created_at: string;
}

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'rodent' | 'turtle' | 'fish' | 'reptile';
  age?: number;
  weight?: number;
  size?: 'small' | 'medium' | 'large';
  activity_level?: 'low' | 'medium' | 'high';
  special_conditions?: string;
  allergies?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  parent_id?: string;
  pet_type?: string;
  slug: string;
  icon?: string;
}

export interface Brand {
  id: string;
  name: string;
  logo_url?: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category_id?: string;
  brand_id?: string;
  pet_type: string[];
  stock: number;
  rating: number;
  review_count: number;
  is_featured: boolean;
  min_age?: number;
  max_age?: number;
  min_weight?: number;
  max_weight?: number;
  activity_levels: string[];
  presentation: string;
  subcategory: string;
  created_at: string;
  category?: Category;
  brand?: Brand;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'shipped' | 'delivered';
  total: number;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string;
  quantity: number;
  selected: boolean;
  product?: Product;
}

export interface BlogPost {
  id: string;
  user_id: string;
  content: string;
  image_url: string;
  video_url: string;
  like_count: number;
  comment_count: number;
  created_at: string;
  profile?: Profile;
  liked?: boolean;
}

export interface BlogComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profile?: Profile;
}

export type Page =
  | 'home'
  | 'products'
  | 'cart'
  | 'blog'
  | 'profile'
  | 'admin'
  | 'about'
  | 'orders'
  | 'pet-profile';

export interface SearchFilters {
  query: string;
  petType: string;
  categoryId: string;
  brandId: string;
  subcategory: string;
  presentation: string;
  sortBy: 'rating' | 'price_asc' | 'price_desc' | 'name';
}
