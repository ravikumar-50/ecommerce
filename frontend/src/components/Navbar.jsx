import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = getCartCount();

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-nav shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-650 to-indigo-500 bg-indigo-600 flex items-center justify-center text-white font-extrabold shadow-md transform group-hover:scale-105 transition-transform duration-300">
                Q
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Quick<span className="text-indigo-600 font-extrabold">Cart</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'text-indigo-600 nav-link-active' : 'text-slate-650 text-slate-600 hover:text-slate-900'}`
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'text-indigo-600 nav-link-active' : 'text-slate-650 text-slate-600 hover:text-slate-900'}`
              }
            >
              Products
            </NavLink>
            {user && (
              <NavLink 
                to="/orders" 
                className={({ isActive }) => 
                  `nav-link ${isActive ? 'text-indigo-600 nav-link-active' : 'text-slate-650 text-slate-600 hover:text-slate-900'}`
                }
              >
                My Orders
              </NavLink>
            )}
          </div>

          {/* Desktop Action Items */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Cart Indicator */}
            <Link 
              to="/cart" 
              className="relative p-2.5 text-slate-600 hover:text-indigo-600 rounded-xl hover:bg-slate-100 transition-all duration-300"
            >
              <ShoppingCart size={21} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-indigo-600 rounded-full shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Admin Dashboard */}
            {user && user.role === 'admin' && (
              <Link 
                to="/admin" 
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100 transition-all duration-300 shadow-sm"
              >
                <Shield size={16} />
                <span>Admin</span>
              </Link>
            )}

            {/* User Account / Login */}
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 max-w-[120px] truncate">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 p-2 text-slate-500 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-all duration-300"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-750 text-slate-700 hover:text-slate-900 transition-all duration-350"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4.5 py-2 text-sm font-semibold text-white bg-indigo-605 bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-300"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-3">
            {/* Cart Button */}
            <Link 
              to="/cart" 
              className="relative p-2 text-slate-650 text-slate-600 hover:text-indigo-600"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-indigo-600 rounded-full shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-950 focus:outline-none rounded-xl hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-fade-in bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-3 shadow-md">
          <NavLink
            to="/"
            onClick={handleLinkClick}
            className={({ isActive }) => 
              `block px-3 py-2.5 rounded-xl text-base font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            onClick={handleLinkClick}
            className={({ isActive }) => 
              `block px-3 py-2.5 rounded-xl text-base font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`
            }
          >
            Products
          </NavLink>
          {user && (
            <NavLink
              to="/orders"
              onClick={handleLinkClick}
              className={({ isActive }) => 
                `block px-3 py-2.5 rounded-xl text-base font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`
              }
            >
              My Orders
            </NavLink>
          )}

          {user && user.role === 'admin' && (
            <Link
              to="/admin"
              onClick={handleLinkClick}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-base font-semibold text-amber-800 bg-amber-50"
            >
              <Shield size={18} />
              <span>Admin Dashboard</span>
            </Link>
          )}

          <div className="pt-4 border-t border-slate-100">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-750 font-bold text-indigo-600">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800">{user.name}</div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    handleLinkClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-base font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-2">
                <Link
                  to="/login"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
