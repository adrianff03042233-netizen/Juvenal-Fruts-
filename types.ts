
export enum OrderStatus {
  OPEN = 'Aberto',
  IN_SERVICE = 'Em atendimento',
  COMPLETED = 'Concluído'
}

// Fixed missing User interface required by AuthModal.tsx
export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  icon: string;
  themeColor: string;
}

export interface Ticket {
  id: string;
  productId: string;
  productName: string;
  purchaseDate: string;
  status: OrderStatus;
}