import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { _id, name, image, price, category, stock, rating } = product;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-1.5 transition-all duration-300">
      
      {/* Product Image Panel */}
      <Link to={`/products/${_id}`} className="relative block overflow-hidden aspect-[4/3] bg-slate-100">
        {/* Category Label */}
        <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 text-xs font-semibold tracking-wide bg-indigo-50/90 text-indigo-700 backdrop-blur-md rounded-lg shadow-sm border border-indigo-150">
          {category}
        </span>
        
        {/* Low Inventory Label */}
        {stock <= 5 && stock > 0 && (
          <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 text-xs font-semibold tracking-wide bg-rose-50/95 text-rose-650 text-rose-600 backdrop-blur-md rounded-lg shadow-sm border border-rose-100">
            Only {stock} left!
          </span>
        )}
        
        {stock === 0 && (
          <div className="absolute inset-0 z-15 bg-slate-900/60 flex items-center justify-center backdrop-blur-sm">
            <span className="px-4 py-2 font-bold tracking-wider text-xs text-white bg-slate-800 rounded-xl border border-slate-700 shadow-md">
              OUT OF STOCK
            </span>
          </div>
        )}

        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Dynamic Details Overlay on Hover */}
        <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <span className="p-3 bg-white hover:bg-slate-50 text-slate-800 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
            <Eye size={20} />
          </span>
        </div>
      </Link>

      {/* Info & Action Body */}
      <div className="flex flex-col flex-1 p-5">
        <Link to={`/products/${_id}`} className="hover:text-indigo-650 transition-colors">
          <h3 className="text-base font-bold text-slate-800 truncate mb-1.5" title={name}>
            {name}
          </h3>
        </Link>

        {/* Rating and Stars */}
        <div className="flex items-center gap-1.5 mb-4.5 mb-3">
          <div className="flex items-center text-amber-500">
            <Star size={15} fill="currentColor" />
          </div>
          <span className="text-xs font-bold text-slate-700">{rating.toFixed(1)}</span>
          <span className="text-xs text-slate-400">| Rating</span>
        </div>

        {/* Price & Cart Actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-105 border-t border-slate-100">
          <div>
            <span className="text-xs text-slate-400 block mb-0.5">Price</span>
            <span className="text-lg font-extrabold text-slate-900">${price.toFixed(2)}</span>
          </div>
          
          {stock > 0 ? (
            <button
              onClick={handleAdd}
              className="flex items-center justify-center p-3 text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-md transform active:scale-95 transition-all duration-200"
              title="Add to Cart"
            >
              <ShoppingCart size={18} />
            </button>
          ) : (
            <button
              disabled
              className="p-3 text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed"
              title="Out of Stock"
            >
              <ShoppingCart size={18} />
            </button>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default ProductCard;
