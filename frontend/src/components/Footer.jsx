import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-gradient-to-b from-gray-50/50 to-gray-100/70 dark:from-gray-950/40 dark:to-gray-950/80 backdrop-blur-md text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* ------- Top Trust Guarantees Bar ------- */}
      <div className=" py-8 bg-white/40 dark:bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">100% Authentic</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Sourced directly from verified brands</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">Fast Dispatch</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Express shipping available</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">7 Days Return</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Hassle-free 100% money back</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">Secure Payment</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">256-Bit SSL encrypted checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------- Main Footer Grid ------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Brand & Social Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block group">
              <img
                src={assets.logo}
                className="w-32 filter dark:brightness-110 dark:contrast-125 transition-transform duration-300 group-hover:scale-105"
                alt="ZenTra logo"
              />
            </Link>

            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm leading-relaxed">
              Crafting refined apparel and modern essentials designed with superior comfort, clean tailoring, and timeless elegance for the contemporary wardrobe.
            </p>

            {/* Operational Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Worldwide Shipping Active</span>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-3 pt-1">
              {['instagram', 'twitter', 'facebook', 'pinterest'].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-9 h-9 rounded-xl border border-premium bg-white dark:bg-gray-900 flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all duration-200 shadow-sm hover:scale-110"
                  aria-label={`ZenTra on ${social}`}
                >
                  <span className="text-xs font-bold capitalize">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Shop Catalog */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Shop Collections
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/collection" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/collection" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Men's Wear
                </Link>
              </li>
              <li>
                <Link to="/collection" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Women's Wear
                </Link>
              </li>
              <li>
                <Link to="/collection" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Kids Collection
                </Link>
              </li>
              <li>
                <Link to="/collection" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Bestsellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/orders" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200">
                  Help Center & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>244001 Ashiyana Phase-1, MDA Office U.P, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919528865099" className="hover:text-black dark:hover:text-white transition-colors duration-200">
                  +91 9528865099
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:admin@ZenTra.com" className="break-all hover:text-black dark:hover:text-white transition-colors duration-200">
                  admin@ZenTra.com
                </a>
              </li>
              <li className="pt-1 text-xs text-gray-400">
                Support Hours: Mon - Sat (9:00 AM - 8:00 PM IST)
              </li>
            </ul>
          </div>

        </div>

        {/* ------- Payment Badges & Copyright Bottom Bar ------- */}
        <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} ZenTra Inc. All rights reserved. Built with precision & passion.
            </p>
          </div>

          {/* Payment Partner Logos */}
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Accepted Payments:</span>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md border border-premium bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-700 dark:text-gray-300">STRIPE</span>
              <span className="px-2.5 py-1 rounded-md border border-premium bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-700 dark:text-gray-300">RAZORPAY</span>
              <span className="px-2.5 py-1 rounded-md border border-premium bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-700 dark:text-gray-300">VISA / MC</span>
              <span className="px-2.5 py-1 rounded-md border border-premium bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-700 dark:text-gray-300">COD</span>
            </div>
          </div>

          {/* Back to Top Smooth Scroll */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white transition duration-200 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
