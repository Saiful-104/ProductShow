'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  // ---------- Login ----------
  const handleLogin = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!loginData.email) errs.email = 'Email is required';
    if (!loginData.password) errs.password = 'Password is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    const res = await signIn('credentials', {
      redirect: false,
      email: loginData.email,
      password: loginData.password,
    });

    setLoading(false);
    if (res?.error) {
      toast.error('Invalid email or password');
      setErrors({ password: 'Invalid email or password' });
    } else {
      toast.success('Welcome back!');
      router.push('/');
    }
  };

  // ---------- Register ----------
  // const handleRegister = (e) => {
  //   e.preventDefault();
  //   const errs = {};
  //   if (!registerData.name.trim()) errs.name = 'Name is required';
  //   if (!registerData.email) errs.email = 'Email is required';
  //   else if (!/\S+@\S+\.\S+/.test(registerData.email)) errs.email = 'Enter a valid email';
  //   if (!registerData.password) errs.password = 'Password is required';
  //   else if (registerData.password.length < 6) errs.password = 'Minimum 6 characters';
  //   if (registerData.password !== registerData.confirm) errs.confirm = 'Passwords do not match';

  //   if (Object.keys(errs).length) { setErrors(errs); return; }
  //   setErrors({});

  //   // For a JSON-only frontend project, show success and switch to login
  //   toast.success('Account created! Please log in.');
  //   setTab('login');
  //   setLoginData({ email: registerData.email, password: '' });
  //   setRegisterData({ name: '', email: '', password: '', confirm: '' });
  // };
  const handleRegister = async (e) => {
  e.preventDefault();

  // Inline validation
  const errs = {};
  if (!registerData.name.trim()) errs.name = 'Name is required';
  if (!registerData.email) errs.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(registerData.email))
    errs.email = 'Enter a valid email';
  if (!registerData.password) errs.password = 'Password is required';
  else if (registerData.password.length < 6)
    errs.password = 'Minimum 6 characters';
  if (registerData.password !== registerData.confirm)
    errs.confirm = 'Passwords do not match';

  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }

  setErrors({});
  setLoading(true);

  try {
    // Call the real API route to save the user
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: registerData.name,
        email: registerData.email,
        password: registerData.password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      // Handle duplicate email or server error
      if (res.status === 409) {
        setErrors({ email: 'This email is already registered' });
      } else {
        toast.error(data.error || 'Registration failed');
      }
      return;
    }

    // Success — switch to login with email pre-filled
    toast.success('Account created! Please sign in.');
    setTab('login');
    setLoginData({ email: registerData.email, password: '' });
    setRegisterData({ name: '', email: '', password: '', confirm: '' });

  } catch (err) {
    toast.error('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const handleGoogle = async () => {
    setLoading(true);
    await signIn('google', { callbackUrl: '/' });
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-300'
    }`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome to ProductShow</h1>
            <p className="text-gray-500 mt-2">Sign in to your account or create a new one</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Tab switcher */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => { setTab('login'); setErrors({}); }}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === 'login'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => { setTab('register'); setErrors({}); }}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === 'register'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Register
              </button>
            </div>

            <div className="p-8">
              {/* Google button — shown on both tabs */}
              <button
                onClick={handleGoogle}
                disabled={loading}
                className="flex items-center justify-center w-full border border-gray-300 text-gray-700 py-2.5 rounded-md hover:bg-gray-50 transition-colors font-medium mb-6 gap-3"
              >
                <FaGoogle className="text-red-500" size={16} />
                Continue with Google
              </button>

              <div className="flex items-center gap-3 mb-6">
                <hr className="flex-1 border-gray-200" />
                <span className="text-xs text-gray-400 font-medium">OR</span>
                <hr className="flex-1 border-gray-200" />
              </div>

              {/* ── LOGIN FORM ── */}
              {tab === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4" noValidate>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        placeholder="••••••••"
                        className={inputClass('password') + ' pr-10'}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPass ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>

                  <div className="text-xs text-gray-500 bg-blue-50 rounded-md p-3 border border-blue-100">
                    Demo: <strong>test@example.com</strong> / <strong>password123</strong>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-md hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </button>

                  <p className="text-center text-sm text-gray-500">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setTab('register'); setErrors({}); }}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Register here
                    </button>
                  </p>
                </form>
              )}

              {/* ── REGISTER FORM ── */}
              {tab === 'register' && (
                <form onSubmit={handleRegister} className="space-y-4" noValidate>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                      placeholder="John Doe"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        placeholder="Min. 6 characters"
                        className={inputClass('password') + ' pr-10'}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPass ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={registerData.confirm}
                      onChange={(e) => setRegisterData({ ...registerData, confirm: e.target.value })}
                      placeholder="Repeat your password"
                      className={inputClass('confirm')}
                    />
                    {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-md hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50"
                  >
                    Create Account
                  </button>

                  <p className="text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setTab('login'); setErrors({}); }}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Sign in
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}