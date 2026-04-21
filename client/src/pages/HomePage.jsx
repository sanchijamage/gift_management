import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const slideshowImages = [
  'https://images.pexels.com/photos/264787/pexels-photo-264787.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/3738374/pexels-photo-3738374.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/3097880/pexels-photo-3097880.jpeg?auto=compress&cs=tinysrgb&w=1200',
];

const getCategoryImage = (cat) => {
  const defaults = {
    Birthday:
      'https://images.pexels.com/photos/3608263/pexels-photo-3608263.jpeg?auto=compress&cs=tinysrgb&w=1200',
    Housewarming:
      'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=1200',
    Anniversary:
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200',
    Others:
      'https://images.pexels.com/photos/264787/pexels-photo-264787.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };

  return cat.image || defaults[cat.name] || defaults.Others;
};

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/products'),
          api.get('/categories'),
        ]);
        setFeatured(productsRes.data.slice(0, 4));
        setCategories(categoriesRes.data);
      } catch (err) {
        setError('Could not load homepage data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const featuredCategories = categories.slice(0, 4);
  const popularProducts = featured.length ? featured : [];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="rounded-[28px] shadow-md overflow-hidden bg-gradient-to-br from-pastelPink/70 via-pastelBeige to-pastelLavender/80">
        <div className="px-6 py-12 md:px-12 md:py-16 grid gap-10 md:grid-cols-2 items-center">
          <div className="space-y-5">
            <p className="uppercase tracking-[0.35em] text-xs text-slate-600">
              Giftoria
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-deepPlum leading-tight">
              Find the Perfect Gift for Every Occasion
            </h1>
            <p className="text-slate-700 max-w-xl">
              Curated gifts with a cute, modern pastel aesthetic — designed to
              feel special from the moment they open the box.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Shop Now
              </Link>
              <Link to="/products" className="btn-secondary">
                Explore Categories
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md h-72 rounded-[28px] bg-white/70 backdrop-blur shadow-md flex items-center justify-center overflow-hidden">
              <img
                key={slideshowImages[slideIndex]}
                src={slideshowImages[slideIndex]}
                alt="Featured gift"
                className="w-full h-full object-cover rounded-[22px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories (4 Large Boxes) */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-deepPlum">
              Featured Categories
            </h2>
            <p className="text-sm text-slate-600">
              Pick an occasion and we’ll show the perfect gifts.
            </p>
          </div>
          <Link to="/products" className="text-sm font-medium text-slate-600 hover:text-deepPlum">
            View all
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat._id}
                to={`/products?category=${cat._id}`}
                className="relative h-64 rounded-2xl overflow-hidden shadow-md transition-shadow"
              >
                <img
                  src={getCategoryImage(cat)}
                  alt={cat.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/35" />
                <div className="relative h-full flex items-center justify-center">
                  <p className="text-white text-2xl font-semibold drop-shadow">
                    {cat.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Popular Products */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-deepPlum">
              Popular Products
            </h2>
            <p className="text-sm text-slate-600">
              Customer favorites right now.
            </p>
          </div>
          <Link to="/products" className="text-sm font-medium text-slate-600 hover:text-deepPlum">
            Shop all
          </Link>
        </div>

        {loading && <Loader />}
        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {popularProducts.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;

