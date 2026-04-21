import { useEffect, useState } from 'react';

const FilterSidebar = ({
  categories,
  initialFilters,
  onChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters.category || ''
  );
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || '');
  const [search, setSearch] = useState(initialFilters.search || '');

  useEffect(() => {
    onChange({
      category: selectedCategory,
      minPrice,
      maxPrice,
      search,
      // preserve any existing sort from URL
      sort: initialFilters.sort || 'default',
    });
    // We intentionally do NOT include `onChange` or `initialFilters`
    // here to avoid creating an infinite update loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, minPrice, maxPrice, search]);

  const handleClear = () => {
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSearch('');
  };

  return (
    <aside className="bg-white rounded-2xl shadow-md border border-slate-100 p-5 space-y-5">
      <h2 className="text-lg font-semibold text-deepPlum">Filters</h2>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.2em]">
          Category
        </p>
        <div className="space-y-1 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="category"
              value=""
              checked={selectedCategory === ''}
              onChange={() => setSelectedCategory('')}
            />
            <span>All</span>
          </label>
          {categories.map((cat) => (
            <label key={cat._id} className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                value={cat._id}
                checked={selectedCategory === cat._id}
                onChange={() => setSelectedCategory(cat._id)}
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.2em]">
          Price Range
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            className="w-1/2 rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            className="w-1/2 rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.2em]">
          Search
        </p>
        <input
          type="text"
          placeholder="Search products..."
          className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button
        type="button"
        onClick={handleClear}
        className="w-full rounded-2xl border border-slate-200 text-sm py-2 hover:bg-gray-50"
      >
        Clear Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;

