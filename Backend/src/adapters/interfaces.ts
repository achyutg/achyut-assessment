export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
  isTopRated?: boolean;
}

export interface CatalogProvider {
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  getCategories(): Promise<string[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
}

export interface EnquiryPayload {
  productId: string;
  productTitle: string;
  customerName: string;
  customerEmail: string;
  message: string;
}

export interface EmailProvider {
  sendEnquiry(payload: EnquiryPayload): Promise<void>;
}
