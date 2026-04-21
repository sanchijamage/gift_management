import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = keyword.trim();
    if (!trimmed) {
      navigate('/products');
      return;
    }
    navigate(`/products?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-max py-4 flex items-center gap-4">
        {/* Left: brand */}
        <Link to="/" className="flex items-center gap-2 min-w-[140px]">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-pastelPink to-pastelLavender flex items-center justify-center shadow-md">
            <span className="text-deepPlum text-xl">🎁</span>
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-semibold bg-gradient-to-r from-deepPlum to-pink-500 bg-clip-text text-transparent">
              Giftoria
            </span>
            <span className="block text-[11px] text-slate-500">
              Curated Gifts for Every Special Moment
            </span>
          </div>
        </Link>

        {/* Center: search */}
        <form onSubmit={handleSearch} className="flex-1">
          <div className="flex items-center bg-gray-50 border border-slate-200 rounded-2xl shadow-sm px-3 py-2">
            <span className="text-slate-400 mr-2">🔎</span>
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-transparent outline-none text-sm"
              placeholder="Search gifts..."
            />
            <button
              type="submit"
              className="ml-2 rounded-2xl bg-pastelPink px-4 py-1.5 text-sm font-medium text-deepPlum hover:scale-[1.02] transition-transform"
            >
              Search
            </button>
          </div>
        </form>

        {/* Right: links */}
        <div className="flex items-center gap-5">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? 'text-deepPlum' : 'text-slate-600 hover:text-deepPlum'
              }`
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? 'text-deepPlum' : 'text-slate-600 hover:text-deepPlum'
              }`
            }
          >
            About
          </NavLink>

          <div className="relative group">
            <button
              type="button"
              className="text-sm font-medium text-slate-600 hover:text-deepPlum"
            >
              Admin ▾
            </button>
            <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-md border border-slate-100 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
              <NavLink
                to="/admin/add-product"
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 rounded-t-2xl"
              >
                Add Product
              </NavLink>
              <NavLink
                to="/admin/add-category"
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50"
              >
                Add Category
              </NavLink>
              <NavLink
                to="/admin/manage-products"
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 rounded-b-2xl"
              >
                Manage Products
              </NavLink>
            </div>
          </div>

          <Link
            to="/cart"
            className="relative flex items-center justify-center h-10 w-10 rounded-2xl bg-gray-50 border border-slate-200 shadow-sm hover:scale-105 transition-transform"
            aria-label="Cart"
          >
            <span className="text-deepPlum text-lg">🛒</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-deepPlum text-white text-xs rounded-full px-1.5">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

