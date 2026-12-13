const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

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

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

export const api = {
  getHome: () => fetch(`${API_BASE}/home`).then((r) => handleResponse<{ products: Product[] }>(r)),
  getCategories: () =>
    fetch(`${API_BASE}/categories`).then((r) => handleResponse<{ categories: string[] }>(r)),
  getCategoryProducts: (name: string) =>
    fetch(`${API_BASE}/categories/${encodeURIComponent(name)}`).then((r) =>
      handleResponse<{ topRated: Product[]; additional: Product[] }>(r)
    ),
  searchProducts: (q: string) =>
    fetch(`${API_BASE}/products/search?q=${encodeURIComponent(q)}`).then((r) =>
      handleResponse<{ products: Product[] }>(r)
    ),
  getProduct: (id: string) =>
    fetch(`${API_BASE}/products/${encodeURIComponent(id)}`).then((r) =>
      handleResponse<{ product: Product }>(r)
    ),
  submitEnquiry: (payload: {
    productId: string;
    productTitle: string;
    customerName: string;
    customerEmail: string;
    message: string;
  }) =>
    fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then((r) => handleResponse<{ message: string }>(r)),
};
