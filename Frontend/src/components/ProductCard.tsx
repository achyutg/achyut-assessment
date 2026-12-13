import { Link } from 'react-router-dom';
import { Product } from '../api/client';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition flex flex-col"
    >
      <div className="relative h-48 bg-white p-4 flex items-center justify-center border-b border-slate-100">
        {product.isTopRated && (
          <span className="absolute top-2 left-2 bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded">
            Top Rated
          </span>
        )}
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">{product.category}</p>
          <h3 className="font-medium text-slate-900 line-clamp-2 group-hover:text-blue-600">
            {product.title}
          </h3>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-bold text-slate-900">${product.price.toFixed(2)}</span>
          <span className="text-xs text-slate-500">
            ★ {product.rating.rate} ({product.rating.count})
          </span>
        </div>
      </div>
    </Link>
  );
}
