import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, RefreshCw, ArchiveX } from 'lucide-react';

const ProductCatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Read search & category from URL query parameters (makes sharing URLs or clicking categories from home page work instantly!)
  const searchQuery = searchParams.get('search') || '';
  const categoryQuery = searchParams.get('category') || 'All';
  const [sortOption, setSortOption] = useState('newest');

  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      try {
        let url = '/products';
        const params = new URLSearchParams();
        
        if (categoryQuery && categoryQuery !== 'All') {
          params.append('category', categoryQuery);
        }
        if (searchQuery) {
          params.append('search', searchQuery);
        }

        const queryString = params.toString();
        const response = await api.get(queryString ? `${url}?${queryString}` : url);
        
        let loadedProducts = response.data;

        // Perform client-side sorting based on options
        if (sortOption === 'price-low') {
          loadedProducts.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'price-high') {
          loadedProducts.sort((a, b) => b.price - a.price);
        } else if (sortOption === 'rating') {
          loadedProducts.sort((a, b) => b.rating - a.rating);
        }

        setProducts(loadedProducts);
      } catch (error) {
        console.error('Error fetching catalog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, [searchQuery, categoryQuery, sortOption]);

  const categories = ['All', 'Electronics', 'Accessories', 'Apparel', 'Home & Living'];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (value) {
      searchParams.set('search', value);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  const handleCategorySelect = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const clearFilters = () => {
    setSearchParams({});
    setSortOption('newest');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Catalog Page Header & Title */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Explore Catalog</h1>
          <p className="text-sm text-slate-500 mt-1.5">Discover premium tech, apparel, and home decoration items.</p>
        </div>

        {/* Dynamic Filter / Search / Sort Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center bg-white p-5 rounded-2xl border border-slate-100 shadow-premium">
          {/* Search Input Box */}
          <div className="relative lg:col-span-2">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="block w-full pl-11 pr-4 py-2.5 border border-slate-200 focus:border-indigo-650 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
            />
          </div>

          {/* Sort Selector Dropdown */}
          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="block w-full px-4 py-2.5 border border-slate-200 focus:border-indigo-650 focus:border-indigo-600 focus:ring-0 rounded-xl bg-slate-50 text-slate-700 text-sm font-semibold transition-colors appearance-none cursor-pointer"
            >
              <option value="newest">Newest Releases</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          <div>
            <button
              onClick={clearFilters}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 hover:border-slate-300 text-slate-655 text-slate-600 hover:text-slate-900 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all duration-300"
            >
              <RefreshCw size={15} />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* Main Grid View */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Category Filter Sidebar (Desktop) */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-premium space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-850 text-slate-800 border-b border-slate-100 pb-3">
                <SlidersHorizontal size={17} />
                <span className="text-sm uppercase tracking-wider">Categories</span>
              </div>
              
              <div className="flex flex-col gap-1.5">
                {categories.map((cat, idx) => {
                  const isSelected = categoryQuery === cat;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleCategorySelect(cat)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                        isSelected 
                          ? 'bg-indigo-50 text-indigo-750 text-indigo-650 font-bold border-l-4 border-indigo-600'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Categories Horizontal scrollbar (Mobile) */}
          <div className="lg:hidden flex overflow-x-auto gap-2 pb-2 scrollbar-none">
            {categories.map((cat, idx) => {
              const isSelected = categoryQuery === cat;
              return (
                <button
                  key={idx}
                  onClick={() => handleCategorySelect(cat)}
                  className={`flex-shrink-0 px-4 py-2 text-xs font-bold rounded-full transition-all duration-250 border ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Cards Grid Panel */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 6].map((n) => (
                  <div key={n} className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse space-y-4">
                    <div className="bg-slate-200 rounded-xl aspect-[4/3] w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              /* Empty Matching State Illustration */
              <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-premium flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-slate-50 text-slate-400 rounded-full">
                  <ArchiveX size={48} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">No matching products found</h3>
                <p className="text-sm text-slate-500 max-w-sm">
                  We couldn't find any products in category "{categoryQuery}" matching your search "{searchQuery}". Try using different keywords or resetting filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-indigo-500/10 transition-all duration-300"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductCatalogPage;
