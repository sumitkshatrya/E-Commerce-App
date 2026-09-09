import { useContext, useEffect, useRef, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useLocation, Link } from 'react-router-dom';

const LOgin = () => {
  const [currentState, setCurrentState] = useState('Login'); // 'Login' | 'Sign Up'
  const { token, setToken, navigate, backendUrl, resolvePendingCartAction } = useContext(ShopContext);
  const location = useLocation();

  const [name, setName] = useState('');
  const [password, setPassword] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [pwStrength, setPwStrength] = useState(0);
  const hasCompletedAuthRedirect = useRef(false);

  const completeLoginFlow = async (authToken) => {
    if (hasCompletedAuthRedirect.current) {
      return;
    }

    hasCompletedAuthRedirect.current = true;
    const pendingAction = await resolvePendingCartAction(authToken);
    const returnPath = pendingAction?.returnPath || location.state?.from || '/';

    if (pendingAction) {
      toast.success('Item added to cart successfully');
    }

    navigate(returnPath, { replace: true });
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success('Welcome! Your account has been created.');
          await completeLoginFlow(response.data.token);
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success('Welcome back!');
          await completeLoginFlow(response.data.token);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (token) {
      completeLoginFlow(token);
    }
  }, [token]);

  useEffect(() => {
    let s = 0;
    if (password.length >= 8) s += 1;
    if (password.length >= 12) s += 1;
    if (/[A-Z]/.test(password)) s += 1;
    if (/[0-9]/.test(password)) s += 1;
    if (/[^A-Za-z0-9]/.test(password)) s += 1;
    setPwStrength(Math.min(5, s));
  }, [password]);

  return (
    <div className="min-h-[65vh] flex items-center justify-center py-6 px-3 text-gray-900 dark:text-gray-100 max-w-5xl mx-auto">
      
      {/* Outer Auth Container (Split Screen Layout) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 bg-premium-card border border-premium rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
        
        {/* Left Side: Brand & Executive Showcase Panel (5 cols on desktop) */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-between p-6 bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white overflow-hidden">
          {/* Ambient Glow Effects */}
          <div className="absolute top-0 left-0 w-52 h-52 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-52 h-52 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Logo */}
          <div className="relative z-10 space-y-1">
            <Link to="/" className="inline-block font-serif text-xl font-bold tracking-tight text-white">
              FOREVER <span className="text-emerald-400 font-sans text-[10px] uppercase tracking-widest block">Collection</span>
            </Link>
          </div>

          {/* Center Showcase Message */}
          <div className="relative z-10 space-y-4 my-auto">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-emerald-300 border border-white/10 backdrop-blur-md inline-block">
              ★ Premium Shopping Portal
            </span>
            <h2 className="text-2xl font-serif font-bold leading-tight text-white">
              Elevate Your Daily Lifestyle & Shopping Experience
            </h2>
            <p className="text-[11px] text-gray-300 leading-relaxed font-medium">
              Join over 50,000+ fashion enthusiasts. Access private member discounts, priority delivery, and hassle-free 7-day returns.
            </p>

            {/* Feature Checkpoints */}
            <div className="space-y-1 pt-1 text-[11px] font-semibold text-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</div>
                <span>1-Click Express Checkout & Address Book</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</div>
                <span>Exclusive 20% Off Welcome Voucher</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</div>
                <span>Real-Time Package Dispatch Notifications</span>
              </div>
            </div>
          </div>

          {/* Bottom Security Footer */}
          <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
            <span>🔒 256-Bit SSL Encrypted</span>
            <span>100% Authentic Products</span>
          </div>
        </div>

        {/* Right Side: Interactive Auth Form (7 cols on desktop) */}
        <div className="lg:col-span-7 p-4 sm:p-7 flex flex-col justify-center space-y-5 bg-premium-card">
          
          {/* Top Segmented Mode Switcher */}
          <div className="flex items-center p-1 rounded-2xl bg-gray-100 dark:bg-gray-900 border border-premium max-w-xs mx-auto w-full">
            <button
              type="button"
              onClick={() => setCurrentState('Login')}
              className={`flex-1 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 cursor-pointer focus:outline-none ${currentState === 'Login' ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow-md' : 'text-gray-500 hover:text-black dark:hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setCurrentState('Sign Up')}
              className={`flex-1 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 cursor-pointer focus:outline-none ${currentState === 'Sign Up' ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow-md' : 'text-gray-500 hover:text-black dark:hover:text-white'}`}
            >
              Create Account
            </button>
          </div>

          {/* Form Title & Subtitle */}
          <div className="text-center space-y-1">
            <h2 className="font-serif text-2xl font-bold text-gray-900 dark:text-white">
              {currentState === 'Login' ? 'Welcome Back!' : 'Create Your Account'}
            </h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {currentState === 'Login'
                ? 'Please enter your credentials to access your orders and wishlist.'
                : 'Fill in your details below to unlock exclusive member privileges.'}
            </p>
          </div>

          {/* Auth Form */}
          <form onSubmit={onSubmitHandler} className="space-y-3 max-w-sm mx-auto w-full">
            
            {/* Full Name (Sign Up only) */}
            {currentState === 'Sign Up' && (
              <div className="space-y-1 animate-fade-in">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                    type="text"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                  type="email"
                  placeholder="john.doe@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                  Password
                </label>
                {currentState === 'Login' && (
                  <button
                    type="button"
                    onClick={() => navigate('/forgot-password')}
                    className="text-[11px] font-semibold text-gray-500 hover:text-black dark:hover:text-white transition underline underline-offset-4"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="w-full pl-10 pr-11 py-2.5 rounded-2xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-gray-500 hover:text-black dark:hover:text-white"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {/* Real-time Password Strength Visualizer (Sign Up mode) */}
              {currentState === 'Sign Up' && password && (
                <div className="pt-1 space-y-1 animate-fade-in">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-gray-500">Strength:</span>
                    <span className="font-bold uppercase text-[10px] text-emerald-600 dark:text-emerald-400">
                      {pwStrength <= 2 ? 'Weak' : pwStrength <= 4 ? 'Moderate' : 'Strong'}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= pwStrength ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-800'}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Action CTA */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-black dark:bg-white text-white dark:text-black font-bold tracking-wider text-[11px] py-3 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 uppercase cursor-pointer flex items-center justify-center gap-2 focus:outline-none disabled:opacity-60 disabled:hover:scale-100"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{currentState === 'Login' ? 'Signing In...' : 'Creating Account...'}</span>
                  </span>
                ) : (
                  <span>{currentState === 'Login' ? 'Sign In To Account' : 'Create Free Account'}</span>
                )}
              </button>
            </div>

            {/* Footer Bottom Redirect Toggle */}
            <div className="text-center text-[11px] font-medium text-gray-500 dark:text-gray-400 pt-1">
              {currentState === 'Login' ? (
                <p>
                  Don't have an account yet?{' '}
                  <button
                    type="button"
                    onClick={() => setCurrentState('Sign Up')}
                    className="font-bold text-black dark:text-white hover:underline underline-offset-4"
                  >
                    Sign Up Now
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setCurrentState('Login')}
                    className="font-bold text-black dark:text-white hover:underline underline-offset-4"
                  >
                    Sign In Here
                  </button>
                </p>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default LOgin;