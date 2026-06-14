import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '', address: '', city: '', postalCode: '', country: 'India',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, address, city, postalCode, country } = form;
    if (!fullName || !address || !city || !postalCode || !country)
      return toast.error('Please fill all fields');

    try {
      setLoading(true);
      const orderItems = cart.map((item) => ({
        product: item.product,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));
      const { data } = await API.post('/orders', {
        items: orderItems,
        shippingAddress: form,
        paymentMethod: 'COD',
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-5">Shipping Information</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input name="fullName" className="input-field" placeholder="John Doe" value={form.fullName} onChange={handleChange} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input name="address" className="input-field" placeholder="123 Main Street" value={form.address} onChange={handleChange} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input name="city" className="input-field" placeholder="Mumbai" value={form.city} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                  <input name="postalCode" className="input-field" placeholder="400001" value={form.postalCode} onChange={handleChange} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input name="country" className="input-field" value={form.country} onChange={handleChange} />
              </div>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-700 mb-2">Payment Method</h3>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" checked readOnly className="text-blue-600" />
                  <span className="text-gray-700">Cash on Delivery (COD)</span>
                </label>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-4">
                {loading ? 'Placing Order...' : `Place Order — ₹${cartTotal.toLocaleString()}`}
              </button>
            </form>
          </div>

          <div className="card p-6 h-fit">
            <h2 className="text-xl font-semibold text-gray-800 mb-5">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.product} className="flex items-center gap-3">
                  <img src={item.image || 'https://via.placeholder.com/50x50'} alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/50x50?text=P'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-800">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-xl">
              <span>Total</span>
              <span className="text-blue-600">₹{cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
