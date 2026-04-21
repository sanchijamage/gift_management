import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } =
    useCart();
  const subtotal = totalPrice;
  const delivery = 0;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold text-deepPlum">Your Cart</h1>
        <p className="text-sm text-slate-600">
          Your cart is empty. Browse products and add your favorite gifts.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-deepPlum">Your Cart</h1>
        <button
          onClick={clearCart}
          className="text-sm text-slate-500 hover:text-deepPlum underline"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,360px]">
        {/* Left: cart items */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-md border border-slate-100 p-4 flex flex-col sm:flex-row gap-4"
            >
              <div className="w-full sm:w-32 h-24 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-slate-400 text-xs">
                    No image
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1">
                <p className="font-semibold text-slate-800 line-clamp-2">
                  {item.name}
                </p>
                <p className="text-sm text-slate-500">
                  {item.category?.name || 'Others'}
                </p>
                <p className="text-deepPlum font-semibold">
                  ${item.price.toFixed(2)}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center border border-slate-200 rounded-2xl overflow-hidden bg-gray-50">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="px-3 py-2 text-sm text-slate-700 hover:bg-white"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 text-sm text-slate-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="px-3 py-2 text-sm text-slate-700 hover:bg-white"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-sm text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: summary card */}
        <div className="bg-white rounded-[28px] shadow-lg border border-slate-100 p-6 sticky top-28 h-fit space-y-4">
          <h2 className="text-lg font-semibold text-deepPlum">
            Order Summary
          </h2>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Delivery</span>
              <span className="font-medium text-green-700">Free</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-slate-600">Total</span>
            <span className="text-xl font-semibold text-deepPlum">
              ${total.toFixed(2)}
            </span>
          </div>

          <Link to="/checkout" className="btn-primary w-full">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

