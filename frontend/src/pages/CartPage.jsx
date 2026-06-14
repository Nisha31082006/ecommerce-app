import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-7xl mb-4">🛒</p>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some products to get started</p>
          <Link to="/" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
          <button onClick={clearCart} className="text-red-500 hover:underline text-sm">Clear all</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.product} className="card p-4 flex items-center gap-4">
                <img
                  src={item.image || 'https://via.placeholder.com/80x80?text=P'}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/80x80?text=P'; }}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                  <p className="text-blue-600 font-bold">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.product, item.quantity - 1)}
                    className="px-3 py-1 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >−</button>
                  <span className="px-3 py-1 font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product, Math.min(item.stock, item.quantity + 1))}
                    className="px-3 py-1 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >+</button>
                </div>
                <p className="font-bold text-gray-800 w-24 text-right">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </p>
                <button
                  onClick={() => removeFromCart(item.product)}
                  className="text-red-400 hover:text-red-600 transition-colors ml-2"
                >✕</button>
              </div>
            ))}
          </div>

          <div className="card p-6 h-fit sticky top-20">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between text-sm text-gray-600">
                  <span className="truncate mr-2">{item.name} × {item.quantity}</span>
                  <span className="flex-shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-800 text-lg">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => user ? navigate('/checkout') : navigate('/login')}
              className="btn-primary w-full py-3 text-base"
            >
              {user ? 'Proceed to Checkout' : 'Login to Checkout'}
            </button>
            <Link to="/" className="block text-center text-blue-600 hover:underline mt-3 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
