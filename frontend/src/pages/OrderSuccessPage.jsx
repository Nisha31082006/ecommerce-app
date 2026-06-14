import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../utils/api';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    API.get(`/orders/${id}`).then(({ data }) => setOrder(data)).catch(console.error);
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="card max-w-lg w-full p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✓</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed!</h1>
        <p className="text-gray-500 mb-6">Thank you for your purchase. We'll process your order soon.</p>

        {order && (
          <div className="bg-gray-50 rounded-lg p-4 text-left mb-6">
            <p className="text-sm text-gray-500 mb-1">Order ID</p>
            <p className="font-mono text-sm text-gray-800 break-all">{order._id}</p>
            <div className="mt-3 flex justify-between">
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="font-bold text-blue-600">₹{order.totalPrice?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span className="inline-block bg-yellow-100 text-yellow-800 text-sm px-2 py-0.5 rounded-full capitalize">
                  {order.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment</p>
                <p className="text-sm font-medium">{order.paymentMethod}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Link to="/dashboard" className="btn-secondary flex-1">My Orders</Link>
          <Link to="/" className="btn-primary flex-1">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
