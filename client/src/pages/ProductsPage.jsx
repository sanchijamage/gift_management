import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import Loader from '../components/Loader';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const ProductsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = useQuery();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currentFilters = {
    category: query.get('category') || '',
    minPrice: query.get('minPrice') || '',
    maxPrice: query.get('maxPrice') || '',
    search: query.get('search') || '',
    sort: query.get('sort') || 'default',
  };

  const fetchProducts = useCallback(
    async (filters) => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (filters.category) params.category = filters.category;
        if (filters.minPrice) params.minPrice = filters.minPrice;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;
        if (filters.search) params.search = filters.search;
        if (filters.sort) params.sort = filters.sort;

        const response = await api.get('/products', { params });
        setProducts(response.data);
      } catch (err) {
        setError('Could not load products. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch {
        // silently ignore for now
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts(currentFilters);
  }, [location.search, fetchProducts]);

  const handleFilterChange = (filters) => {
    const searchParams = new URLSearchParams();
    if (filters.category) searchParams.set('category', filters.category);
    if (filters.minPrice) searchParams.set('minPrice', filters.minPrice);
    if (filters.maxPrice) searchParams.set('maxPrice', filters.maxPrice);
    if (filters.search) searchParams.set('search', filters.search);
    if (filters.sort && filters.sort !== 'default') searchParams.set('sort', filters.sort);

    navigate({
      pathname: '/products',
      search: searchParams.toString(),
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-deepPlum">All Gifts</h1>

      <div className="grid gap-6 md:grid-cols-[280px,1fr]">
        <FilterSidebar
          categories={categories}
          initialFilters={currentFilters}
          onChange={handleFilterChange}
        />

        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <span className="text-sm text-slate-600">
              {products.length} products found
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Sort</span>
              <select
                value={currentFilters.sort}
                onChange={(e) =>
                  handleFilterChange({ ...currentFilters, sort: e.target.value })
                }
                className="rounded-2xl bg-white border border-slate-200 px-3 py-2 text-sm shadow-sm"
              >
                <option value="default">Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading && <Loader />}
          {error && <p className="text-sm text-red-500">{error}</p>}

          {!loading && products.length === 0 && (
            <p className="text-sm text-slate-600">
              No products found. Try adjusting your filters.
            </p>
          )}

          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

