import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all credentials.');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      // Check admin status or normal home routing
      navigate('/', { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-8 bg-white border border-slate-100 rounded-3xl shadow-premium relative overflow-hidden">
        {/* Background visual circles */}
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-indigo-500/5 blur-xl"></div>
        <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-indigo-550/5 blur-xl"></div>

        <div className="text-center relative z-10">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-650 text-indigo-600 font-extrabold shadow-sm mb-4">
            Q
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Sign in to track orders, manage carts, and checkout seamlessly.
          </p>
        </div>

        <form className="mt-8 space-y-6 relative z-10" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-800 rounded-2xl text-xs font-semibold animate-fade-in">
              {error}
            </div>
          )}

          <div className="space-y-4 rounded-md shadow-sm">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-0 rounded-2xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 placeholder-slate-400 text-sm font-medium transition-all duration-300"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-0 rounded-2xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 placeholder-slate-400 text-sm font-medium transition-all duration-300"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 border border-transparent rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none shadow-sm hover:shadow-indigo-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:bg-slate-450 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center relative z-10 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            New to QuickCart?{' '}
            <Link 
              to="/register" 
              className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              <span>Create account</span>
              <ArrowRight size={13} />
            </Link>
          </p>
        </div>

        {/* Development Helper Pill */}
        <div className="mt-4 p-3 bg-amber-50/70 border border-amber-100 rounded-2xl text-center">
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            💡 Testing accounts loaded: <br />
            Customer: <strong className="select-all">user@quickcart.com</strong> (password: <strong className="select-all">user123</strong>) <br />
            Admin: <strong className="select-all">admin@quickcart.com</strong> (password: <strong className="select-all">admin123</strong>)
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
