import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';

const CATEGORY_ORDER = ['Housewarming', 'Anniversary', 'Birthday', 'Others'];

const CategoryStrip = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch {
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  const orderedCategories = useMemo(() => {
    if (categories.length === 0) return [];
    const map = new Map(categories.map((c) => [c.name, c]));
    const ordered = CATEGORY_ORDER.map((name) => map.get(name)).filter(Boolean);
    const remaining = categories.filter((c) => !CATEGORY_ORDER.includes(c.name));
    return [...ordered, ...remaining];
  }, [categories]);

  const activeCategory = searchParams.get('category') || '';

  const handleClick = (categoryId) => {
    navigate(`/products?category=${categoryId}`);
  };

  return (
    <div className="bg-white border-b border-slate-100">
      <div className="container-max">
        <div className="flex gap-6 overflow-x-auto py-3 scrollbar-hide">
          {orderedCategories.map((cat) => {
            const isActive = activeCategory === cat._id;
            return (
              <button
                key={cat._id}
                type="button"
                onClick={() => handleClick(cat._id)}
                className={`group relative whitespace-nowrap text-sm font-medium pb-1 transition-colors ${
                  isActive ? 'text-deepPlum' : 'text-slate-600 hover:text-deepPlum'
                }`}
              >
                {cat.name}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-pastelPink transition-all ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryStrip;

