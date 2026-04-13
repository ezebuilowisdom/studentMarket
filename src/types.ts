export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  shopId: string;
  shopName: string;
  stock: number;
  isFeatured?: boolean;
  createdAt: string;
}

export interface Shop {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  logo: string;
  category: string;
  rating: number;
  totalSales: number;
  isVerified?: boolean;
}

export interface Order {
  id: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled' | 'shipped';
  buyerId: string;
  shopId: string;
  createdAt: string;
  paymentMethod: 'momo' | 'cash' | 'card';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  shopId?: string;
}
