import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, ShoppingBag, ShieldCheck } from 'lucide-react';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const cartTotal = getCartTotal();
  const cartCount = getCartCount();
  
  // Free shipping threshold
  const FREE_SHIPPING_LIMIT = 150;
  const shippingCost = cartTotal >= FREE_SHIPPING_LIMIT ? 0 : 9.99;
  const progressToFreeShipping = Math.min((cartTotal / FREE_SHIPPING_LIMIT) * 100, 100);
  const remainingForFreeShipping = Math.max(FREE_SHIPPING_LIMIT - cartTotal, 0);

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[85vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white p-10 border border-slate-100 rounded-3xl shadow-premium text-center space-y-6">
          <div className="mx-auto w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <ShoppingCart size={40} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Your Cart is Empty</h2>
          <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
            Looks like you haven't added any products to your cart yet. Explore our fresh releases!
          </p>
          <Link
            to="/products"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md hover:shadow-indigo-500/10 transition-all duration-300"
          >
            <ShoppingBag size={17} />
            <span>Start Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Shopping Cart</h1>
          <p className="text-sm text-slate-500 mt-1.5">You have {cartCount} items in your basket.</p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Free Shipping Alert Banner */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-premium space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                {shippingCost === 0 ? (
                  <span className="text-emerald-700">🎉 Congratulations! You unlocked FREE shipping.</span>
                ) : (
                  <span>Add <strong className="text-indigo-650 font-bold">${remainingForFreeShipping.toFixed(2)}</strong> more for free shipping!</span>
                )}
                <span>${cartTotal.toFixed(2)} / ${FREE_SHIPPING_LIMIT}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${progressToFreeShipping}%` }}
                ></div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.product._id} 
                  className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-premium flex flex-col sm:flex-row items-center gap-4 sm:gap-6 transform hover:scale-[1.005] transition-all duration-200"
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-55 bg-slate-50 border border-slate-100 flex-shrink-0">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Name and description details */}
                  <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.product.category}</span>
                    <Link to={`/products/${item.product._id}`} className="hover:text-indigo-650 transition-colors block">
                      <h3 className="text-base font-extrabold text-slate-800 truncate">{item.product.name}</h3>
                    </Link>
                    <span className="text-sm font-extrabold text-slate-900 block sm:hidden">${item.product.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors disabled:opacity-40"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="px-3.5 font-bold text-xs text-slate-850 select-none">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors disabled:opacity-45"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="hidden sm:block text-right">
                    <span className="text-sm font-extrabold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">${item.product.price.toFixed(2)} each</span>
                  </div>

                  {/* Delete Item button */}
                  <button
                    onClick={() => removeFromCart(item.product._id)}
                    className="p-2.5 text-slate-455 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-all duration-300"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              ))}
            </div>

          </div>

          {/* Right: Order Summary box */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-premium space-y-6 sticky top-24">
              <h3 className="text-lg font-extrabold text-slate-950 border-b border-slate-100 pb-4">Order Summary</h3>
              
              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between text-slate-550 text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-800">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-550 text-slate-500">
                  <span>Shipping Cost</span>
                  <span className="font-bold text-slate-850 text-slate-800">
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Estimated Tax</span>
                  <span className="font-bold text-slate-800">$0.00</span>
                </div>
                
                <div className="border-t border-slate-100 pt-4 flex justify-between text-base font-extrabold text-slate-950">
                  <span>Total Amount</span>
                  <span className="text-indigo-600">${(cartTotal + shippingCost).toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Trigger button */}
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 px-4 py-4 text-sm font-bold text-white bg-indigo-650 bg-indigo-650 bg-indigo-600 hover:bg-indigo-750 hover:bg-indigo-700 rounded-2xl shadow-md hover:shadow-indigo-500/10 transform active:scale-98 transition-all duration-300"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                <ShieldCheck size={14} className="text-indigo-400" />
                <span>Simulated Secure Shopping Cart</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CartPage;
