import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { ClipboardList, ShoppingBag, Eye, Calendar, MapPin, Truck, Box } from 'lucide-react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders');
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-800 border-amber-100';
      case 'Processing':
        return 'bg-blue-50 text-blue-800 border-blue-100';
      case 'Shipped':
        return 'bg-indigo-50 text-indigo-800 border-indigo-100';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-800 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-800 border-slate-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="mt-4 text-slate-500 font-medium text-sm text-center">Loading Order History...</div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[85vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white p-10 border border-slate-100 rounded-3xl shadow-premium text-center space-y-6">
          <div className="mx-auto w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-650 text-indigo-650 text-indigo-600">
            <ClipboardList size={40} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">No Orders Yet</h2>
          <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
            You haven't placed any purchases yet. Start exploring the store and add items to your cart!
          </p>
          <Link
            to="/products"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md hover:shadow-indigo-500/10 transition-all duration-300"
          >
            <ShoppingBag size={17} />
            <span>Go to Catalog</span>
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
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Order History</h1>
          <p className="text-sm text-slate-500 mt-1.5">View and track your e-commerce purchases.</p>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div 
              key={order._id}
              className="bg-white rounded-3xl border border-slate-100 shadow-premium overflow-hidden transform hover:scale-[1.002] transition-all duration-200"
            >
              
              {/* Order Card Header */}
              <div className="bg-slate-50/50 px-6 py-4.5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="grid grid-cols-2 sm:flex sm:items-center sm:gap-6 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block mb-0.5">DATE PLACED</span>
                    <span className="text-slate-800 flex items-center gap-1">
                      <Calendar size={13} className="text-indigo-550 text-indigo-600" />
                      <span>{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">TOTAL PRICE</span>
                    <span className="text-indigo-650 font-bold text-slate-800">${order.totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-slate-400 block mb-0.5">ORDER ID</span>
                    <span className="text-slate-750 text-slate-700 font-mono select-all truncate max-w-[150px] block">{order._id}</span>
                  </div>
                </div>

                {/* Status Pill Badge */}
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border ${getStatusBadge(order.status)}`}>
                    {order.status === 'Delivered' ? (
                      <Box size={13} />
                    ) : (
                      <Truck size={13} />
                    )}
                    <span>{order.status}</span>
                  </span>
                </div>
              </div>

              {/* Order Items Body */}
              <div className="p-6 space-y-6">
                
                {/* List Items */}
                <div className="divide-y divide-slate-100">
                  {order.products.map((item, idx) => (
                    <div 
                      key={idx}
                      className="py-4.5 first:pt-0 last:pb-0 flex items-center gap-4 sm:gap-6 text-sm"
                    >
                      {/* We mock image search or let it show a box since backend populated full objects. 
                          Wait, if product id isn't populated we fall back to generic placeholders */}
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400">
                        {/* Mapped snapshot image can't be fetched easily unless we store it. Since Mongoose Order Model doesn't store image URLs in products array, we show simple box or search locally */}
                        <Box size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-slate-800 block truncate" title={item.name}>{item.name}</span>
                        <span className="text-xs text-slate-400 block mt-0.5">${item.price.toFixed(2)} each</span>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-slate-800">${(item.price * item.quantity).toFixed(2)}</span>
                        <span className="text-xs text-slate-400 block mt-0.5">Qty: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Details Bar */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block mb-1 uppercase tracking-wider">Recipient Contact</span>
                    <span className="text-slate-800 block">{order.shippingAddress.name}</span>
                    <span className="text-slate-500 block mt-0.5">📞 {order.shippingAddress.phone}</span>
                  </div>
                  <div className="sm:border-l border-slate-200 sm:pl-4">
                    <span className="text-slate-400 block mb-1 uppercase tracking-wider">Shipping Address</span>
                    <span className="text-slate-805 text-slate-800 block">{order.shippingAddress.address}</span>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default OrderHistoryPage;
