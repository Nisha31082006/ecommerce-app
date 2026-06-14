import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';

const StatCard = ({ icon, label, value, color }) => (
  <div className="card p-6">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${color}`}>
      {icon}
    </div>
    <p className="text-gray-500 text-sm">{label}</p>
    <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
  </div>
);

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/stats')
      .then(({ data }) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => <div key={i} className="card p-6 animate-pulse h-32"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon="👥" label="Total Users" value={stats?.totalUsers} color="bg-blue-50" />
            <StatCard icon="📦" label="Products" value={stats?.totalProducts} color="bg-green-50" />
            <StatCard icon="🛍️" label="Orders" value={stats?.totalOrders} color="bg-yellow-50" />
            <StatCard icon="💰" label="Revenue" value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} color="bg-purple-50" />
          </div>
        )}

        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/admin/products" className="card p-6 hover:shadow-md transition-shadow group">
            <span className="text-3xl mb-3 block">📦</span>
            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Manage Products</h3>
            <p className="text-sm text-gray-500 mt-1">Add, edit, or remove products</p>
          </Link>
          <Link to="/admin/orders" className="card p-6 hover:shadow-md transition-shadow group">
            <span className="text-3xl mb-3 block">🛍️</span>
            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">View Orders</h3>
            <p className="text-sm text-gray-500 mt-1">Manage and track all orders</p>
          </Link>
          <Link to="/admin/users" className="card p-6 hover:shadow-md transition-shadow group">
            <span className="text-3xl mb-3 block">👥</span>
            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Manage Users</h3>
            <p className="text-sm text-gray-500 mt-1">View and manage user accounts</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
