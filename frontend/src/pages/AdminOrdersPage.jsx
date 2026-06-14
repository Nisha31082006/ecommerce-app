import { useState, useEffect } from 'react';
import API from '../utils/api';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders')
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      setOrders((prev) => prev.map((o) => o._id === id ? { ...o, status } : o));
      toast.success('Order status updated');
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">All Orders</h1>

        {loading ? (
          <div className="card p-8 text-center"><div className="animate-spin h-8 w-8 border-b-2 border-blue-600 rounded-full mx-auto"></div></div>
        ) : orders.length === 0 ? (
          <div className="card p-10 text-center text-gray-500">No orders yet</div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-mono text-xs text-gray-400">{order._id}</p>
                    <p className="font-semibold text-gray-800 mt-0.5">{order.user?.name}</p>
                    <p className="text-sm text-gray-500">{order.user?.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className={`text-xs px-3 py-1.5 rounded-full font-medium border-0 cursor-pointer ${STATUS_COLORS[order.status]}`}
                    >
                      {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                    <span className="font-bold text-blue-600">₹{order.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {order.items.map((item) => (
                    <span key={item._id} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      {item.name} ×{item.quantity}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(order.createdAt).toLocaleString('en-IN')} · {order.shippingAddress.city}, {order.shippingAddress.country}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
