import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, Product } from '../api/client';
import { ProductCard } from '../components/ProductCard';

export function CategoryPage() {
  const { name = '' } = useParams();
  const [topRated, setTopRated] = useState<Product[]>([]);
  const [additional, setAdditional] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getCategoryProducts(name)
      .then((res) => {
        setTopRated(res.topRated);
        setAdditional(res.additional);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <p className="text-slate-500">Loading category...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-bold capitalize mb-1">{name}</h1>
        <p className="text-sm text-slate-600 mb-4">Top rated in {name}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRated.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {additional.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-4">More in {name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additional.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
