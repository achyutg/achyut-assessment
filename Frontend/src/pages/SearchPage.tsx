import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, Product } from '../api/client';
import { ProductCard } from '../components/ProductCard';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.searchProducts(q)
      .then((res) => setProducts(res.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [q]);

  if (loading) return <p className="text-slate-500">Searching catalogue...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">
        Search Results {q ? `for "${q}"` : ''}
      </h1>
      <p className="text-sm text-slate-600 mb-6">{products.length} product(s) found</p>

      {products.length === 0 ? (
        <p className="text-slate-500">No matching products found. Try another search term.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
