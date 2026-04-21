import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Could not load this product. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="text-sm text-slate-600">Product not found.</p>;
  }

  const categoryName = product.category?.name || 'Others';

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Left: Large image */}
      <div className="bg-white rounded-2xl shadow-md p-4">
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-50">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-slate-400">
              No image
            </div>
          )}
        </div>
      </div>

      {/* Right: Info card */}
      <div className="bg-white rounded-2xl shadow-md p-6 space-y-5">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            {categoryName}
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold text-deepPlum">
            {product.name}
          </h1>
          <div className="flex items-center gap-2 text-amber-400">
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span className="text-xs text-slate-500">(5.0)</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-deepPlum text-2xl font-semibold">
            ${product.price.toFixed(2)}
          </p>
          <span
            className={`text-xs px-3 py-1 rounded-full ${
              product.stock > 0
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
          </span>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600">Quantity:</span>
          <div className="flex items-center border border-slate-200 rounded-2xl overflow-hidden bg-gray-50">
            <button
              type="button"
              onClick={() =>
                setQuantity((q) => (q > 1 ? q - 1 : 1))
              }
              className="px-3 py-2 text-sm text-slate-700 hover:bg-white"
            >
              -
            </button>
            <span className="px-3 py-2 text-sm text-slate-800">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((q) =>
                  product.stock ? Math.min(q + 1, product.stock) : q + 1
                )
              }
              className="px-3 py-2 text-sm text-slate-700 hover:bg-white"
            >
              +
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            disabled={product.stock === 0}
            className="btn-secondary border border-slate-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;

