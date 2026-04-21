import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Toast from '../components/Toast';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'Cash on Delivery',
  });
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.city || !form.pincode) {
      setToast({ message: 'Please fill all required fields.', type: 'error' });
      return;
    }

    // Demo payment only
    clearCart();
    setToast({ message: 'Order placed successfully! 🎉', type: 'success' });
    setTimeout(() => {
      navigate('/');
    }, 1200);
  };

  if (cartItems.length === 0) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold text-deepPlum">Checkout</h1>
        <p className="text-sm text-slate-600">
          Your cart is empty. Add some gifts before checking out.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr,360px]">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-5"
        >
          <h1 className="text-2xl font-semibold text-deepPlum">
            Checkout
          </h1>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              name="address"
              rows={3}
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
              placeholder="Street, building, landmark"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">
                City <span className="text-red-500">*</span>
              </label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-sm font-medium text-slate-700">
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-gray-50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Payment Method
            </label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm bg-white"
            >
              <option>Cash on Delivery</option>
              <option>Card (demo only)</option>
            </select>
            <p className="text-xs text-slate-500">
              This is a demo checkout. No real payments are processed.
            </p>
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
          >
            Place Order
          </button>
        </form>

        <div className="bg-white rounded-[28px] shadow-lg border border-slate-100 p-6 space-y-4 sticky top-28 h-fit">
          <h2 className="text-lg font-semibold text-deepPlum">
            Order Summary
          </h2>
          <ul className="space-y-2 text-sm max-h-64 overflow-auto pr-1">
            {cartItems.map((item) => (
              <li key={item._id} className="flex justify-between gap-4">
                <span className="flex-1">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-sm text-slate-600">Total</span>
            <span className="text-xl font-semibold text-deepPlum">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </>
  );
};

export default CheckoutPage;

