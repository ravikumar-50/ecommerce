import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* About QuickCart */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-650 bg-indigo-650 bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm">
              Q
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Quick<span className="text-indigo-400">Cart</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            A premium full-stack shopping simulation designed for high-performance portfolio displays and seamless beginner e-commerce testing.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-650 hover:text-white rounded-lg hover:bg-slate-700 transition-colors text-slate-450 text-slate-400">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-650 hover:text-white rounded-lg hover:bg-slate-700 transition-colors text-slate-450 text-slate-400">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-650 hover:text-white rounded-lg hover:bg-slate-700 transition-colors text-slate-450 text-slate-400">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Shop Links */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Shop</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/products" className="hover:text-indigo-400 transition-colors">All Products</Link>
            </li>
            <li>
              <Link to="/products?category=Electronics" className="hover:text-indigo-400 transition-colors">Electronics</Link>
            </li>
            <li>
              <Link to="/products?category=Accessories" className="hover:text-indigo-400 transition-colors">Accessories</Link>
            </li>
            <li>
              <Link to="/products?category=Apparel" className="hover:text-indigo-400 transition-colors">Apparel</Link>
            </li>
          </ul>
        </div>

        {/* Account Info */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Support & Account</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/cart" className="hover:text-indigo-400 transition-colors">View Cart</Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-indigo-400 transition-colors">Order Tracking</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-indigo-400 transition-colors">Sign In</Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-indigo-400 transition-colors">Register Account</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3.5 text-sm">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Get In Touch</h3>
          <div className="flex items-start gap-2.5">
            <MapPin size={18} className="text-indigo-400 flex-shrink-0 mt-0.5" />
            <span>123 Shopping Blvd, Commerce City, NY 10001</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone size={18} className="text-indigo-400 flex-shrink-0" />
            <span>+1 (555) 902-3841</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail size={18} className="text-indigo-400 flex-shrink-0" />
            <span>support@quickcart.com</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} QuickCart E-Commerce. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
