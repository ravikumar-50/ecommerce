import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { Star, ShoppingBag, ArrowLeft, Plus, Minus, ShieldCheck, CheckCircle2 } from 'lucide-react';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="mt-4 text-slate-500 font-medium text-sm text-center">Fetching Details...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800 animate-pulse">Product Details Unavailable</h2>
        <p className="text-sm text-slate-550 max-w-sm">This product may have been modified or deleted. Please explore the main catalog.</p>
        <Link to="/products" className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-650 bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-sm transition-colors">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const { name, image, description, price, category, stock, rating } = product;

  const handleIncrement = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back Button Link */}
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Go Back</span>
          </button>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-premium">
          
          {/* Left Panel: Image Viewer */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-[4/3] flex items-center justify-center">
            <img 
              src={image} 
              alt={name}
              className="w-full h-full object-cover"
            />
            {stock === 0 && (
              <div className="absolute inset-0 bg-slate-950/65 flex items-center justify-center backdrop-blur-sm">
                <span className="px-5 py-2.5 bg-slate-800 text-white rounded-xl border border-slate-700 font-extrabold text-sm tracking-wider">
                  OUT OF STOCK
                </span>
              </div>
            )}
          </div>

          {/* Right Panel: Info and Pricing Details */}
          <div className="flex flex-col space-y-6">
            
            {/* Category and Rating */}
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 text-xs font-semibold text-indigo-755 text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg">
                {category}
              </span>
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                <Star size={16} fill="currentColor" className="text-amber-500" />
                <span>{rating.toFixed(1)}</span>
                <span className="text-xs text-slate-400 font-medium">| Rating</span>
              </div>
            </div>

            {/* Product Title */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
                {name}
              </h1>
            </div>

            {/* Price Tags */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block mb-0.5">Price</span>
                <span className="text-3xl font-extrabold text-slate-900">${price.toFixed(2)}</span>
              </div>

              {/* Dynamic Inventory Badges */}
              <div>
                {stock > 5 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 rounded-xl border border-emerald-150 border-emerald-100 shadow-sm">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>In Stock ({stock} available)</span>
                  </span>
                ) : stock <= 5 && stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-800 bg-amber-50 rounded-xl border border-amber-100 shadow-sm animate-pulse">
                    <span>Only {stock} items left!</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-800 bg-rose-50 rounded-xl border border-rose-100 shadow-sm">
                    <span>Unavailable</span>
                  </span>
                )}
              </div>
            </div>

            {/* Description Text */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Product Overview</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                {description}
              </p>
            </div>

            {/* Actions: Quantities and Basket Triggers */}
            {stock > 0 && (
              <div className="space-y-4 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quantity</span>
                  
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                    <button
                      onClick={handleDecrement}
                      disabled={quantity <= 1}
                      className="p-3 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-5 font-bold text-sm text-slate-800 select-none">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrement}
                      disabled={quantity >= stock}
                      className="p-3 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleAdd}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold text-white bg-indigo-650 bg-indigo-650 bg-indigo-600 hover:bg-indigo-750 hover:bg-indigo-700 rounded-2xl shadow-md hover:shadow-indigo-500/10 transform active:scale-98 transition-all duration-300"
                  >
                    <ShoppingBag size={18} />
                    <span>Add to Cart - ${(price * quantity).toFixed(2)}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Premium Trust badge */}
            <div className="pt-6 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-455 text-slate-400">
              <ShieldCheck size={16} className="text-indigo-400 flex-shrink-0" />
              <span>Tested portfolio product. 100% money-back simulation.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetailsPage;
