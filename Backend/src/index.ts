import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { FakeStoreAdapter } from './adapters/catalog/FakeStoreAdapter';
import { NodemailerAdapter } from './adapters/email/NodemailerAdapter';
import { CatalogService } from './services/CatalogService';
import { createApiRouter } from './routes/api';

dotenv.config();

const PORT = Number(process.env.PORT) || 4000;
const FAKESTORE_BASE_URL = process.env.FAKESTORE_BASE_URL || 'https://fakestoreapi.com';
const SMTP_HOST = process.env.SMTP_HOST || 'localhost';
const SMTP_PORT = Number(process.env.SMTP_PORT) || 1025;
const SALES_INBOX = process.env.SALES_INBOX || 'sales@example.com';

const app = express();
app.use(cors());
app.use(express.json());

const catalogProvider = new FakeStoreAdapter(FAKESTORE_BASE_URL);
const emailProvider = new NodemailerAdapter(SMTP_HOST, SMTP_PORT, SALES_INBOX);
const catalogService = new CatalogService(catalogProvider);

app.use('/api', createApiRouter(catalogService, emailProvider));

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Server Error]:', err.message);
  res.status(502).json({ error: 'Failed to process request. Please try again later.' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
