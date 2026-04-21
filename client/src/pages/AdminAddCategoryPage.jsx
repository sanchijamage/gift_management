import { useState } from 'react';
import api from '../services/api';
import CategoryForm from '../components/CategoryForm';
import Toast from '../components/Toast';

const AdminAddCategoryPage = () => {
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const handleSubmit = async (categoryData) => {
    try {
      await api.post('/categories', categoryData);
      setToast({ message: 'Category added successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to add category', type: 'error' });
    }
  };

  return (
    <>
      <div className="max-w-3xl mx-auto">
        <CategoryForm onSubmit={handleSubmit} />
      </div>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </>
  );
};

export default AdminAddCategoryPage;

