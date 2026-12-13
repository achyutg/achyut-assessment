import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import { createApiRouter } from '../routes/api';
import { CatalogService } from '../services/CatalogService';
import { CatalogProvider, EmailProvider, Product } from '../adapters/interfaces';

const mockProducts: Product[] = Array.from({ length: 6 }, (_, i) => ({
  id: String(i + 1),
  title: `Item ${i + 1}`,
  price: 25 * (i + 1),
  description: i === 2 ? 'Wireless headphones' : 'Everyday essential',
  category: i < 3 ? 'electronics' : "men's clothing",
  image: 'https://example.com',
  rating: { rate: i + 1, count: 15 },
}));

const mockCatalog: CatalogProvider = {
  getAllProducts: async () => mockProducts,
  getProductById: async (id) => mockProducts.find((p) => p.id === id) || null,
  getCategories: async () => ['electronics', "men's clothing"],
  getProductsByCategory: async (cat) => mockProducts.filter((p) => p.category === cat),
};

const mockEmailer: EmailProvider = {
  sendEnquiry: vi.fn().mockResolvedValue(undefined),
};

const app = express();
app.use(express.json());
app.use('/api', createApiRouter(new CatalogService(mockCatalog), mockEmailer));

describe('Product Catalogue API', () => {
  it('returns 5 top rated products on /api/home', async () => {
    const res = await request(app).get('/api/home');
    expect(res.status).toBe(200);
    expect(res.body.products).toHaveLength(5);
    expect(res.body.products[0].id).toBe('6');
  });

  it('splits category products into topRated and additional', async () => {
    const res = await request(app).get('/api/categories/electronics');
    expect(res.status).toBe(200);
    expect(res.body.topRated).toHaveLength(2);
    expect(res.body.additional).toHaveLength(1);
  });

  it('returns only matching products when searching', async () => {
    const res = await request(app).get('/api/products/search?q=wireless');
    expect(res.status).toBe(200);
    expect(res.body.products).toHaveLength(1);
    expect(res.body.products[0].id).toBe('3');
  });

  it('returns product details by id or 404 when missing', async () => {
    const valid = await request(app).get('/api/products/1');
    expect(valid.status).toBe(200);
    expect(valid.body.product.title).toBe('Item 1');

    const missing = await request(app).get('/api/products/999');
    expect(missing.status).toBe(404);
  });

  it('validates enquiry input and triggers email provider', async () => {
    const bad = await request(app).post('/api/enquiries').send({ customerName: 'A' });
    expect(bad.status).toBe(400);

    const good = await request(app).post('/api/enquiries').send({
      productId: '1',
      productTitle: 'Item 1',
      customerName: 'Achyut',
      customerEmail: 'achyut@example.com',
      message: 'Please send bulk pricing details.',
    });
    expect(good.status).toBe(201);
    expect(good.body.message).toContain('Thank you');
    expect(mockEmailer.sendEnquiry).toHaveBeenCalledTimes(1);
  });
});
