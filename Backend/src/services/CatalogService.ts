import { CatalogProvider, Product } from '../adapters/interfaces';

export class CatalogService {
  constructor(private provider: CatalogProvider) {}

  async getHomeFeaturedProducts(limit = 5): Promise<Product[]> {
    const products = await this.provider.getAllProducts();
    return [...products]
      .sort((a, b) => b.rating.rate - a.rating.rate)
      .slice(0, limit)
      .map((p) => ({ ...p, isTopRated: true }));
  }

  async getCategoryView(category: string): Promise<{ topRated: Product[]; additional: Product[] }> {
    const products = await this.provider.getProductsByCategory(category);
    const sorted = [...products].sort((a, b) => b.rating.rate - a.rating.rate);
    const topCount = Math.min(2, sorted.length);

    return {
      topRated: sorted.slice(0, topCount).map((p) => ({ ...p, isTopRated: true })),
      additional: sorted.slice(topCount),
    };
  }

  async searchProducts(query: string): Promise<Product[]> {
    const products = await this.provider.getAllProducts();
    const term = query.trim().toLowerCase();
    if (!term) return products;

    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  async getProductDetail(id: string): Promise<Product | null> {
    return this.provider.getProductById(id);
  }

  async listCategories(): Promise<string[]> {
    return this.provider.getCategories();
  }
}
