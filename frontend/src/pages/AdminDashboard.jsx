import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { Plus, Edit3, Trash2, ShieldCheck, ShoppingBag, ClipboardList, X, CheckCircle, Package, User } from 'lucide-react';

const AdminDashboard = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('products');
  
  // Product States
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null if adding new
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: 'Electronics',
    stock: ''
  });

  // Order States
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  // Fetch Products
  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching admin products:', error);
      showToast('Failed to load products', 'error');
    } finally {
      setProductsLoading(false);
    }
  };

  // Fetch Orders
  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const response = await api.get('/orders/all');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching admin orders:', error);
      showToast('Failed to load orders', 'error');
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Form handlers
  const handleFormChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      image: '',
      description: '',
      category: 'Electronics',
      stock: ''
    });
    setShowProductModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      description: product.description,
      category: product.category,
      stock: product.stock.toString()
    });
    setShowProductModal(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const { name, price, image, description, category, stock } = productForm;

    if (!name || !price || !image || !description || !category || !stock) {
      showToast('Please enter all parameters.', 'error');
      return;
    }

    const payload = {
      name,
      price: parseFloat(price),
      image,
      description,
      category,
      stock: parseInt(stock)
    };

    try {
      if (editingProduct) {
        // Edit Operation
        const response = await api.put(`/products/${editingProduct._id}`, payload);
        showToast(`Successfully updated "${name}"!`, 'success');
        setProducts(products.map(p => p._id === editingProduct._id ? response.data : p));
      } else {
        // Create Operation
        const response = await api.post('/products', payload);
        showToast(`Successfully created "${name}"!`, 'success');
        setProducts([response.data, ...products]);
      }
      setShowProductModal(false);
    } catch (error) {
      showToast(error.response?.data?.message || 'Product save failed', 'error');
    }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${name}"?`)) return;

    try {
      await api.delete(`/products/${id}`);
      showToast(`Deleted "${name}"`, 'info');
      setProducts(products.filter(p => p._id !== id));
    } catch (error) {
      showToast('Failed to delete product', 'error');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await api.put(`/orders/${orderId}/status`, { status: newStatus });
      showToast(`Order status updated to "${newStatus}"`, 'success');
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: response.data.status } : o));
    } catch (error) {
      showToast('Failed to update status', 'error');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Processing':
        return 'bg-blue-50 text-blue-700 border-blue-105 border-blue-100';
      case 'Shipped':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
              <ShieldCheck className="text-amber-500" />
              <span>Admin Control Center</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1.5">Manage products catalog and update user ordering statuses.</p>
          </div>

          {/* Action trigger */}
          {activeTab === 'products' && (
            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <Plus size={16} />
              <span>Add New Product</span>
            </button>
          )}
        </div>

        {/* Dashboard Tabs Bar */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold text-sm border-b-2 transition-all duration-200 ${
              activeTab === 'products'
                ? 'border-indigo-600 text-indigo-700 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Package size={17} />
            <span>Manage Products ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold text-sm border-b-2 transition-all duration-200 ${
              activeTab === 'orders'
                ? 'border-indigo-600 text-indigo-700 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <ClipboardList size={17} />
            <span>Manage Orders ({orders.length})</span>
          </button>
        </div>

        {/* Dynamic Panel view */}
        <div>
          {/* TAB 1: Products Panel */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-premium overflow-hidden">
              {productsLoading ? (
                <div className="p-12 text-center animate-pulse text-sm text-slate-500 font-medium">Loading catalog...</div>
              ) : products.length === 0 ? (
                <div className="p-12 text-center text-sm text-slate-500">No products inside database. Add one to start catalog!</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100 text-sm">
                    <thead className="bg-slate-50/50">
                      <tr>
                        <th className="px-6 py-4 text-left font-bold text-slate-400 uppercase tracking-wider text-xs">Product Details</th>
                        <th className="px-6 py-4 text-left font-bold text-slate-400 uppercase tracking-wider text-xs">Category</th>
                        <th className="px-6 py-4 text-left font-bold text-slate-400 uppercase tracking-wider text-xs">Price</th>
                        <th className="px-6 py-4 text-left font-bold text-slate-400 uppercase tracking-wider text-xs">Stock Level</th>
                        <th className="px-6 py-4 text-center font-bold text-slate-400 uppercase tracking-wider text-xs">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((p) => (
                        <tr key={p._id} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-50 border border-slate-200 flex-shrink-0">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="font-bold text-slate-800 max-w-xs truncate" title={p.name}>{p.name}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2.5 py-1 bg-slate-105 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg">{p.category}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap font-extrabold text-slate-900">${p.price.toFixed(2)}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`font-bold text-xs ${p.stock <= 5 ? 'text-rose-600' : 'text-slate-655 text-slate-600'}`}>
                              {p.stock} units
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center space-x-2">
                            <button
                              onClick={() => openEditModal(p)}
                              className="inline-flex p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-colors"
                              title="Edit product"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p._id, p.name)}
                              className="inline-flex p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition-colors"
                              title="Delete product"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Orders Panel */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {ordersLoading ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-premium animate-pulse text-sm text-slate-500">
                  Loading orders log...
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-premium text-sm text-slate-500">
                  No customer orders placed yet in this system.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((o) => (
                    <div 
                      key={o._id}
                      className="bg-white p-5 rounded-3xl border border-slate-100 shadow-premium flex flex-col lg:flex-row justify-between lg:items-center gap-6"
                    >
                      <div className="space-y-3.5 flex-1 min-w-0">
                        {/* ID & Date */}
                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                          <span className="text-slate-400">ORDER ID: <span className="font-mono text-slate-800 font-extrabold select-all">{o._id}</span></span>
                          <span className="text-slate-400">DATE: <span className="text-slate-750 text-slate-700">{new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
                        </div>

                        {/* Customer Info */}
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                          <User size={14} className="text-indigo-500" />
                          <span>BUYER: <strong className="text-slate-800 font-bold">{o.user?.name || 'Anonymous'}</strong> ({o.user?.email || 'N/A'})</span>
                        </div>

                        {/* Items Grid snapshot */}
                        <div className="flex flex-wrap gap-2">
                          {o.products.map((item, idx) => (
                            <span 
                              key={idx}
                              className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-semibold text-slate-700"
                            >
                              {item.name} <strong className="text-indigo-650 font-extrabold">x{item.quantity}</strong>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Total Amount & Status Actions */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between lg:justify-end gap-5">
                        <div className="lg:text-right">
                          <span className="text-xs text-slate-400 block mb-0.5">Total Paid</span>
                          <span className="text-lg font-extrabold text-slate-900">${o.totalAmount.toFixed(2)}</span>
                        </div>

                        {/* Dropdown status changer */}
                        <div className="space-y-1.5 w-full sm:w-auto">
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Update</label>
                          <select
                            value={o.status}
                            onChange={(e) => handleStatusChange(o._id, e.target.value)}
                            className={`block w-full sm:w-auto px-3.5 py-1.5 text-xs font-bold border rounded-xl appearance-none cursor-pointer focus:ring-0 ${getStatusBadge(o.status)}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* TAB 1 MODAL SCREEN: Product Add / Edit Screen overlay */}
        {showProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fade-in">
            <div className="max-w-lg w-full bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-premium flex flex-col relative animate-fade-in-up max-h-[90vh] overflow-y-auto">
              
              {/* Close Button */}
              <button
                onClick={() => setShowProductModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-655 text-slate-600 p-1.5 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={18} />
              </button>

              <h2 className="text-xl font-extrabold text-slate-950 border-b border-slate-100 pb-3 mb-5">
                {editingProduct ? `Edit "${editingProduct.name}"` : 'Add New Product'}
              </h2>

              <form onSubmit={handleProductSubmit} className="space-y-4">
                {/* Product Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. QuickCore Headset"
                    value={productForm.name}
                    onChange={handleFormChange}
                    className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-800 text-sm font-medium transition-colors bg-slate-50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Price */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Price ($ USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      name="price"
                      required
                      placeholder="e.g. 59.99"
                      value={productForm.price}
                      onChange={handleFormChange}
                      className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-800 text-sm font-medium transition-colors bg-slate-50"
                    />
                  </div>

                  {/* Stock Level */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Stock Quantity</label>
                    <input
                      type="number"
                      name="stock"
                      required
                      placeholder="e.g. 20"
                      value={productForm.stock}
                      onChange={handleFormChange}
                      className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-800 text-sm font-medium transition-colors bg-slate-50"
                    />
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Category</label>
                  <select
                    name="category"
                    value={productForm.category}
                    onChange={handleFormChange}
                    className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-750 text-slate-700 text-sm font-semibold transition-colors bg-slate-50 appearance-none cursor-pointer"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Apparel">Apparel</option>
                    <option value="Home & Living">Home & Living</option>
                  </select>
                </div>

                {/* Image URL link */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Product Image URL</label>
                  <input
                    type="url"
                    name="image"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={productForm.image}
                    onChange={handleFormChange}
                    className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-800 text-sm font-medium transition-colors bg-slate-50"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Specify a realistic Unsplash link.</span>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Description Summary</label>
                  <textarea
                    name="description"
                    required
                    rows="3"
                    placeholder="Detail product features, parameters, guarantees, etc."
                    value={productForm.description}
                    onChange={handleFormChange}
                    className="block w-full px-3.5 py-2 border border-slate-200 focus:border-indigo-650 focus:ring-0 rounded-xl text-slate-850 text-slate-800 text-sm font-light transition-colors bg-slate-50"
                  ></textarea>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 justify-end border-t border-slate-100 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="px-5 py-2.5 border border-slate-205 text-slate-500 hover:text-slate-900 border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-bold text-white bg-indigo-650 bg-indigo-650 bg-indigo-600 hover:bg-indigo-755 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-indigo-500/10 transition-all duration-300"
                  >
                    <span>Save Changes</span>
                  </button>
                </div>

              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
