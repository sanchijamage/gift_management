import { useEffect, useState } from 'react';

const emptyProduct = {
  name: '',
  price: '',
  description: '',
  stock: '',
  category: '',
  image: '',
};

const ProductForm = ({ categories, initialProduct, onSubmit, submitLabel }) => {
  const [form, setForm] = useState(emptyProduct);

  useEffect(() => {
    if (initialProduct) {
      setForm({
        name: initialProduct.name || '',
        price: initialProduct.price || '',
        description: initialProduct.description || '',
        stock: initialProduct.stock || '',
        category: initialProduct.category?._id || initialProduct.category || '',
        image: initialProduct.image || '',
      });
    } else {
      setForm(emptyProduct);
    }
  }, [initialProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) return;
    const payload = {
      ...form,
      price: Number(form.price),
      stock: form.stock === '' ? 0 : Number(form.stock),
    };
    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card space-y-4 max-w-xl mx-auto"
    >
      <h1 className="text-2xl font-semibold text-deepPlum">
        {submitLabel}
      </h1>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="Product name"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">
          Price <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="price"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="Price"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Stock</label>
        <input
          type="number"
          name="stock"
          min="0"
          value={form.stock}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="Stock quantity"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">
          Category <span className="text-red-500">*</span>
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
        >
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Image URL</label>
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="https://..."
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="Describe the product..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-deepPlum text-white py-2.5 text-sm font-medium shadow-soft hover:scale-[1.02] transition-transform"
      >
        {submitLabel}
      </button>
    </form>
  );
};

export default ProductForm;

