import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import { ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, Home, ClipboardList, Phone, User, MapPin } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);

  const cartTotal = getCartTotal();
  // Free shipping check
  const FREE_SHIPPING_LIMIT = 150;
  const shippingCost = cartTotal >= FREE_SHIPPING_LIMIT ? 0 : 9.99;
  const orderFinalTotal = cartTotal + shippingCost;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    const { name, street, city, state, zip, phone } = formData;

    if (!name || !street || !city || !state || !zip || !phone) {
      showToast('Please complete all shipping address fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      const fullAddress = `${street}, ${city}, ${state} - ${zip}`;
      const payload = {
        products: cartItems.map(item => ({
          product: item.product._id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        })),
        shippingAddress: {
          name,
          address: fullAddress,
          phone
        },
        totalAmount: orderFinalTotal
      };

      const response = await api.post('/orders', payload);
      setCreatedOrder(response.data);
      setOrderSuccess(true);
      clearCart(); // Clear local and db cart
      showToast('Order placed successfully!', 'success');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to place order. Try again.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Render Order Success State
  if (orderSuccess && createdOrder) {
    // Generate simulated delivery dates
    const today = new Date();
    const deliveryMin = new Date(today);
    deliveryMin.setDate(today.getDate() + 3);
    const deliveryMax = new Date(today);
    deliveryMax.setDate(today.getDate() + 5);

    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const deliveryString = `${deliveryMin.toLocaleDateString('en-US', options)} - ${deliveryMax.toLocaleDateString('en-US', options)}`;

    return (
      <div className="min-h-[85vh] bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white p-8 sm:p-12 border border-slate-100 rounded-3xl shadow-premium text-center space-y-8 animate-fade-in">
          
          {/* Animated checkmark icon */}
          <div className="mx-auto w-20 h-20 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-md">
            <CheckCircle2 size={42} className="animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Thank You for Your Order!</h2>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              Your order has been received and is currently processing. A confirmation mail was sent.
            </p>
          </div>

          {/* Summarized Details */}
          <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl text-left space-y-4">
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold border-b border-slate-200 pb-3">
              <span>ORDER ID: <span className="text-slate-750 text-slate-700 font-extrabold font-mono select-all">{createdOrder._id}</span></span>
              <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-100 rounded-lg">Pending</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-slate-400 block mb-1">SHIPPING TO</span>
                <span className="font-bold text-slate-800 block">{createdOrder.shippingAddress.name}</span>
                <span className="text-slate-500 block mt-0.5">{createdOrder.shippingAddress.address}</span>
                <span className="text-slate-500 block mt-0.5">📞 {createdOrder.shippingAddress.phone}</span>
              </div>
              <div className="sm:border-l border-slate-200 sm:pl-4">
                <span className="font-bold text-slate-400 block mb-1">DELIVERY ESTIMATE</span>
                <span className="font-extrabold text-indigo-700 block text-sm">{deliveryString}</span>
                <span className="text-slate-500 block mt-0.5">Payment: Cash on Delivery (COD)</span>
                <span className="text-slate-500 block mt-1 font-bold text-slate-805 text-slate-800">Total Price: ${createdOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 hover:border-slate-350 text-slate-655 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all duration-300"
            >
              <Home size={16} />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/orders"
              className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <ClipboardList size={16} />
              <span>View Order History</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Secure Checkout</h1>
          <p className="text-sm text-slate-500 mt-1.5">Review your shipping parameters and complete order creation.</p>
        </div>

        {/* Checkout Forms Container */}
        <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Panel: Shipping Details Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-premium space-y-6">
              
              <div className="flex items-center gap-2 font-bold text-slate-800 border-b border-slate-100 pb-3">
                <MapPin size={18} className="text-indigo-600" />
                <span className="text-sm uppercase tracking-wider">Shipping Address</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Recipient Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-11 pr-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                    />
                  </div>
                </div>

                {/* Street Address */}
                <div className="sm:col-span-2">
                  <label htmlFor="street" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    id="street"
                    name="street"
                    required
                    placeholder="123 Main St, Apt 4B"
                    value={formData.street}
                    onChange={handleChange}
                    className="block w-full px-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                  />
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    placeholder="New York"
                    value={formData.city}
                    onChange={handleChange}
                    className="block w-full px-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                  />
                </div>

                {/* State */}
                <div>
                  <label htmlFor="state" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    State / Region
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    required
                    placeholder="NY"
                    value={formData.state}
                    onChange={handleChange}
                    className="block w-full px-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                  />
                </div>

                {/* ZIP Code */}
                <div>
                  <label htmlFor="zip" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    ZIP / Postal Code
                  </label>
                  <input
                    type="text"
                    id="zip"
                    name="zip"
                    required
                    placeholder="10001"
                    value={formData.zip}
                    onChange={handleChange}
                    className="block w-full px-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Phone size={16} />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full pl-11 pr-4 py-2.5 border border-slate-200 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* Payment Method section */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-premium space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Payment Method</h3>
              <div className="p-4 border-2 border-indigo-600 rounded-2xl bg-indigo-50/40 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 text-sm block">Cash on Delivery (COD)</span>
                  <span className="text-xs text-slate-500 block mt-0.5">Pay in cash when order gets delivered at your shipping doorstep.</span>
                </div>
                <div className="w-5 h-5 rounded-full border-4 border-indigo-650 border-indigo-600 bg-white"></div>
              </div>
            </div>

          </div>

          {/* Right Panel: Order Basket Recap */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-premium space-y-6 sticky top-24">
              <h3 className="text-lg font-extrabold text-slate-950 border-b border-slate-100 pb-4">Order Items</h3>
              
              {/* List items briefly */}
              <div className="max-h-60 overflow-y-auto space-y-3.5 pr-2">
                {cartItems.map((item) => (
                  <div key={item.product._id} className="flex justify-between items-center gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 block truncate" title={item.product.name}>{item.product.name}</span>
                        <span className="text-slate-450 text-slate-400 block mt-0.5">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-slate-800 text-right">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Summaries */}
              <div className="border-t border-slate-100 pt-4 space-y-3 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-805 text-slate-800">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping Cost</span>
                  <span className="font-bold text-slate-808 text-slate-805 text-slate-800">
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-slate-100 pt-4 flex justify-between text-sm font-extrabold text-slate-950">
                  <span>Final Total</span>
                  <span className="text-indigo-600">${orderFinalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Order Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-4 py-4 text-sm font-bold text-white bg-indigo-650 bg-indigo-650 bg-indigo-600 hover:bg-indigo-750 hover:bg-indigo-750 hover:bg-indigo-700 rounded-2xl shadow-md hover:shadow-indigo-500/10 transform active:scale-98 transition-all duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Place Order (COD)</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                <ShieldCheck size={14} className="text-indigo-400" />
                <span>Simulated Secure Shopping Cart</span>
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};

export default CheckoutPage;
