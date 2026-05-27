import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { name, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all registration fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const result = await register(name, email, password);
    setLoading(false);

    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-8 bg-white border border-slate-100 rounded-3xl shadow-premium relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-indigo-500/5 blur-xl"></div>
        <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-indigo-550/5 blur-xl"></div>

        <div className="text-center relative z-10">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-650 text-indigo-600 font-extrabold shadow-sm mb-4">
            Q
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Register to join QuickCart and explore our premium product collections.
          </p>
        </div>

        <form className="mt-8 space-y-6 relative z-10" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-805 text-rose-800 rounded-2xl text-xs font-semibold animate-fade-in">
              {error}
            </div>
          )}

          <div className="space-y-4">
            {/* Full Name Input */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <User size={18} />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-0 rounded-2xl bg-slate-50/50 hover:bg-slate-50 text-slate-800 placeholder-slate-400 text-sm font-medium transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
            </div>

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
                  placeholder="•••••••• (Min 6 chars)"
                />
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={confirmPassword}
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
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 border border-transparent rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none shadow-sm hover:shadow-indigo-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <UserPlus size={18} />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center relative z-10 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            Already have an account?{' '}
            <Link 
              to="/login" 
              className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              <span>Sign in</span>
              <ArrowRight size={13} />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
