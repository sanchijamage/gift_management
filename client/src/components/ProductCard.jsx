import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const categoryName = product.category?.name || 'Others';
  const inStock = product.stock > 0;
  const isPopular = product.stock > 20;
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    addToCart(product, 1);
  };

  const showFallback = !product.image || imgError;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full">
      <div className="relative h-44 w-full bg-gray-50">
        {!showFallback ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-slate-400 bg-gradient-to-br from-pastelPink/40 to-pastelLavender/40">
            Image not available
          </div>
        )}

        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`text-xs px-2 py-1 rounded-full shadow-sm ${
              inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
          {isPopular && (
            <span className="text-xs px-2 py-1 rounded-full shadow-sm bg-pastelPink text-deepPlum">
              Popular
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs text-slate-500">{categoryName}</p>
        <h3 className="font-semibold text-slate-800 line-clamp-2">
          {product.name}
        </h3>

        {/* Static 5-star rating display */}
        <div className="flex items-center gap-1 text-amber-400">
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span className="text-xs text-slate-500 ml-1">(5.0)</span>
        </div>

        <p className="text-deepPlum font-semibold text-lg">
          ${product.price.toFixed(2)}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!inStock}
            className="rounded-2xl bg-pastelPink text-deepPlum py-2 text-sm font-medium shadow-sm hover:scale-[1.02] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
          <Link
            to={`/product/${product._id}`}
            className="inline-flex items-center justify-center rounded-2xl bg-deepPlum text-white py-2 text-sm font-medium shadow-sm hover:scale-[1.02] transition-transform"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

