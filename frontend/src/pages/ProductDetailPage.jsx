import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <button onClick={() => navigate(-1)} className="text-blue-600 hover:underline mb-6 inline-flex items-center gap-1">
          ← Back
        </button>
        <div className="card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <img
              src={product.image || 'https://via.placeholder.com/600x500?text=Product'}
              alt={product.name}
              className="w-full h-96 object-cover"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/600x500?text=No+Image'; }}
            />
            <div className="p-8 flex flex-col justify-center">
              <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full inline-w-fit w-fit mb-3">
                {product.category || 'General'}
              </span>
              <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>
              <p className="text-gray-500 mb-6 leading-relaxed">{product.description}</p>
              <p className="text-4xl font-bold text-blue-600 mb-6">₹{product.price.toLocaleString()}</p>

              <div className="flex items-center gap-2 mb-4">
                <span className={`inline-flex items-center gap-1 text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
                </span>
              </div>

              {product.stock > 0 && (
                <div className="flex items-center gap-3 mb-6">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors"
                    >−</button>
                    <span className="px-4 py-2 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      className="px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors"
                    >+</button>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="btn-primary flex-1 py-3"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => { handleAddToCart(); navigate('/cart'); }}
                  disabled={product.stock === 0}
                  className="btn-secondary flex-1 py-3"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
