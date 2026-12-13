import { CatalogProvider, Product } from '../interfaces';

export class FakeStoreAdapter implements CatalogProvider {
  constructor(private baseUrl: string) {}

  private normalize(raw: any): Product {
    return {
      id: String(raw.id),
      title: String(raw.title),
      price: Number(raw.price),
      description: String(raw.description),
      category: String(raw.category),
      image: String(raw.image),
      rating: raw.rating ?? { rate: 0, count: 0 },
    };
  }

  async getAllProducts(): Promise<Product[]> {
    const res = await fetch(`${this.baseUrl}/products`);
    if (!res.ok) throw new Error('Upstream catalog error');
    const data = await res.json();
    return data.map(this.normalize);
  }

  async getProductById(id: string): Promise<Product | null> {
    const res = await fetch(`${this.baseUrl}/products/${encodeURIComponent(id)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('Upstream product error');
    const text = await res.text();
    if (!text) return null;
    return this.normalize(JSON.parse(text));
  }

  async getCategories(): Promise<string[]> {
    const res = await fetch(`${this.baseUrl}/products/categories`);
    if (!res.ok) throw new Error('Upstream categories error');
    return res.json();
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const res = await fetch(`${this.baseUrl}/products/category/${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error('Upstream category products error');
    const data = await res.json();
    return data.map(this.normalize);
  }
}
