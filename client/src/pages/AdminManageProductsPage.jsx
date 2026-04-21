import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import ProductForm from '../components/ProductForm';

const AdminManageProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const loadData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (error) {
      setToast({ message: 'Failed to load products or categories', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;
    try {
      await api.delete(`/products/${id}`);
      setToast({ message: 'Product deleted', type: 'success' });
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      setToast({ message: 'Failed to delete product', type: 'error' });
    }
  };

  const handleUpdate = async (data) => {
    if (!editingProduct) return;
    try {
      const res = await api.put(`/products/${editingProduct._id}`, data);
      setToast({ message: 'Product updated', type: 'success' });
      setProducts((prev) =>
        prev.map((p) => (p._id === editingProduct._id ? res.data : p))
      );
      setEditingProduct(null);
    } catch (error) {
      setToast({ message: 'Failed to update product', type: 'error' });
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold text-deepPlum">Manage Products</h1>
        <p className="text-sm text-slate-600 mt-1">
          Edit or delete products (no authentication in this demo).
        </p>
      </div>

      <div className="overflow-auto bg-white rounded-2xl shadow-md border border-slate-100 p-4">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-100">
              <th className="py-2 pr-4">Image</th>
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Category</th>
              <th className="py-2 pr-4">Price</th>
              <th className="py-2 pr-4">Stock</th>
              <th className="py-2 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="border-b border-slate-50">
                <td className="py-2 pr-4">
                  <div className="h-12 w-12 rounded-2xl overflow-hidden bg-gray-50 border border-slate-100">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-slate-400 text-xs">
                        —
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-2 pr-4">{product.name}</td>
                <td className="py-2 pr-4">
                  {product.category?.name || '—'}
                </td>
                <td className="py-2 pr-4">${product.price.toFixed(2)}</td>
                <td className="py-2 pr-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      product.stock > 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td className="py-2 pr-0 text-right space-x-2">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(product)}
                    className="text-sm rounded-2xl bg-pastelPink text-deepPlum px-4 py-2 hover:scale-[1.02] transition-transform shadow-sm"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product._id)}
                    className="text-sm rounded-2xl bg-red-100 text-red-600 px-4 py-2 hover:scale-[1.02] transition-transform shadow-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingProduct && (
        <div className="max-w-3xl mx-auto">
          <ProductForm
            categories={categories}
            initialProduct={editingProduct}
            onSubmit={handleUpdate}
            submitLabel="Update Product"
          />
        </div>
      )}

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </div>
  );
};

export default AdminManageProductsPage;

