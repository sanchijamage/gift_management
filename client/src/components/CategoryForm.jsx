import { useState } from 'react';

const CategoryForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onSubmit({ name, image });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card space-y-4 max-w-md mx-auto"
    >
      <h1 className="text-2xl font-semibold text-deepPlum">Add Category</h1>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="Category name"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Image URL</label>
        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="https://..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-deepPlum text-white py-2.5 text-sm font-medium shadow-soft hover:scale-[1.02] transition-transform"
      >
        Add Category
      </button>
    </form>
  );
};

export default CategoryForm;

