import { Router } from 'express';
import { z } from 'zod';
import { CatalogService } from '../services/CatalogService';
import { EmailProvider } from '../adapters/interfaces';

const enquirySchema = z.object({
  productId: z.string().min(1),
  productTitle: z.string().min(1),
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Please provide a valid email address'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
});

export function createApiRouter(catalog: CatalogService, emailer: EmailProvider): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  router.get('/home', async (_req, res, next) => {
    try {
      const products = await catalog.getHomeFeaturedProducts(5);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });

  router.get('/categories', async (_req, res, next) => {
    try {
      const categories = await catalog.listCategories();
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  });

  router.get('/categories/:name', async (req, res, next) => {
    try {
      const data = await catalog.getCategoryView(req.params.name);
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  router.get('/products/search', async (req, res, next) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const products = await catalog.searchProducts(q);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });

  router.get('/products/:id', async (req, res, next) => {
    try {
      const product = await catalog.getProductDetail(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json({ product });
    } catch (err) {
      next(err);
    }
  });

  router.post('/enquiries', async (req, res, next) => {
    try {
      const parsed = enquirySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid enquiry details',
          details: parsed.error.flatten().fieldErrors,
        });
      }

      await emailer.sendEnquiry(parsed.data);
      res.status(201).json({
        message: 'Thank you! Your enquiry has been received by our sales team.',
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
