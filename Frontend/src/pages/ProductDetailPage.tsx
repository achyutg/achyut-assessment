import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, Product } from '../api/client';
import { EnquiryModal } from '../components/EnquiryModal';

export function ProductDetailPage() {
  const { id = '' } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEnquiry, setShowEnquiry] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.getProduct(id)
      .then((res) => setProduct(res.product))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-slate-500">Loading product details...</p>;
  if (error || !product) return <p className="text-red-600">{error || 'Product not found'}</p>;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 md:p-8">
      <Link
        to={`/category/${encodeURIComponent(product.category)}`}
        className="text-xs uppercase tracking-wider text-blue-600 font-semibold hover:underline"
      >
        ← {product.category}
      </Link>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-6 flex items-center justify-center border border-slate-100 rounded-lg h-80">
          <img src={product.image} alt={product.title} className="max-h-full object-contain" />
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">{product.title}</h1>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
            <span className="text-sm text-slate-500">
              ★ {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">{product.description}</p>

          <div className="pt-4">
            <button
              onClick={() => setShowEnquiry(true)}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      {showEnquiry && <EnquiryModal product={product} onClose={() => setShowEnquiry(false)} />}
    </div>
  );
}
