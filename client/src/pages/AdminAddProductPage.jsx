import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import ProductForm from '../components/ProductForm';

const AdminAddProductPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (error) {
        setToast({ message: 'Failed to load categories', type: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (productData) => {
    try {
      await api.post('/products', productData);
      setToast({ message: 'Product added successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to add product', type: 'error' });
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="max-w-3xl mx-auto">
        <ProductForm
          categories={categories}
          onSubmit={handleSubmit}
          submitLabel="Add Product"
        />
      </div>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </>
  );
};

export default AdminAddProductPage;

