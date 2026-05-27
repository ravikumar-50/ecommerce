import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Sparkles, Truck, ShieldCheck, HelpCircle } from 'lucide-react';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/products');
        // Take the first 4 products as featured items
        setFeaturedProducts(response.data.slice(0, 4));
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Electronics', count: '2 Products', color: 'from-blue-500 to-indigo-500', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&auto=format&fit=crop&q=40' },
    { name: 'Accessories', count: '3 Products', color: 'from-amber-500 to-orange-500', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100&auto=format&fit=crop&q=40' },
    { name: 'Apparel', count: '1 Product', color: 'from-rose-500 to-pink-500', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&auto=format&fit=crop&q=40' },
    { name: 'Home & Living', count: '2 Products', color: 'from-emerald-500 to-teal-500', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=100&auto=format&fit=crop&q=40' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 shadow-inner">
        {/* Ambient background light circles */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-indigo-650 bg-indigo-600/20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-650 bg-purple-600/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={12} />
              <span>Elevate Your Shopping Experience</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Premium Products <br />
              <span className="bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
                Delivered Instantly
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-355 text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Welcome to QuickCart! Discover curated tech accessories, sleek apparel, and sophisticated homeware styled for modern lifestyles. Built for ultimate speed and convenience.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/products"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg hover:shadow-indigo-500/20 transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Browse Products</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="#categories-section"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-350"
              >
                Categories
              </a>
            </div>
          </div>

          {/* Hero graphic mockup */}
          <div className="hidden lg:flex justify-end relative">
            <div className="w-[450px] h-[350px] bg-gradient-to-tr from-indigo-600/30 to-purple-650 bg-indigo-600/10 rounded-3xl p-6 border border-white/10 shadow-glass relative transform hover:rotate-1 transition-all duration-500">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80" 
                alt="QuickCart Wireless Headphones"
                className="w-full h-full object-cover rounded-2xl shadow-premium border border-white/10 transform -translate-x-4 -translate-y-4 hover:translate-x-0 hover:translate-y-0 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-10 relative z-25">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-8 rounded-2xl border border-slate-100 shadow-premium">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Swift & Secure Shipping</h4>
              <p className="text-xs text-slate-500 mt-1">Carefully packaged and delivered straight to your door step.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Safe & Certified Payments</h4>
              <p className="text-xs text-slate-500 mt-1">Mock checkout supporting standard cash and card details securely.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <HelpCircle size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">24/7 Dedicated Support</h4>
              <p className="text-xs text-slate-500 mt-1">Quick answers to product specifications and order fulfillment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Shop by Category</h2>
            <p className="text-xs text-slate-550 mt-1">Handpicked quality essentials curated by QuickCart teams.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link 
              key={idx}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative h-48 bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <img 
                src={cat.img} 
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-60 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent flex flex-col justify-end p-5">
                <h4 className="font-extrabold text-white text-lg tracking-wide">{cat.name}</h4>
                <p className="text-xs text-slate-300 mt-0.5">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Featured Releases</h2>
            <p className="text-xs text-slate-550 mt-1">Discover popular customer selections and fresh updates.</p>
          </div>
          <Link 
            to="/products"
            className="flex items-center gap-1.5 text-sm font-semibold text-indigo-650 hover:text-indigo-700 transition-colors"
          >
            <span>See All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse space-y-4">
                <div className="bg-slate-200 rounded-xl aspect-[4/3] w-full"></div>
                <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                <div className="h-4 bg-slate-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
