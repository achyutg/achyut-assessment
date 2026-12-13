import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';

export function Navbar() {
  const [categories, setCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.getCategories()
      .then((res) => setCategories(res.categories))
      .catch(() => setCategories([]));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-6 flex-wrap">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
            Balaji Store<span className="text-blue-600">.</span>
          </Link>
          <nav className="flex items-center gap-4 flex-wrap">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/category/${encodeURIComponent(cat)}`}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 capitalize"
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>

        <form onSubmit={handleSearch} className="flex w-full md:w-80">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border border-slate-300 rounded-l-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            className="bg-slate-900 text-white px-4 py-1.5 rounded-r-md text-sm font-medium hover:bg-slate-800"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
