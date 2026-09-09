import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass border-b border-premium transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={assets.logo} className="w-28 transition-transform duration-300 group-hover:scale-105" alt="logo" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <NavLink to="/" className={({ isActive }) => `text-gray-600 hover:text-black transition nav-link-hover ${isActive ? 'text-black nav-link-active' : ''}`}>
              HOME
            </NavLink>
            <NavLink to="/collection" className={({ isActive }) => `text-gray-600 hover:text-black transition nav-link-hover ${isActive ? 'text-black nav-link-active' : ''}`}>
              COLLECTION
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-gray-600 hover:text-black transition nav-link-hover ${isActive ? 'text-black nav-link-active' : ''}`}>
              ABOUT
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `text-gray-600 hover:text-black transition nav-link-hover ${isActive ? 'text-black nav-link-active' : ''}`}>
              CONTACT
            </NavLink>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Search Icon */}
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition focus:outline-none"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* User Profile */}
            <div className="relative group">
              <button
                onClick={() => (token ? null : navigate("/login"))}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition focus:outline-none"
                aria-label="User Profile"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              {token && (
                <div className="absolute right-0 top-full pt-2 w-44 hidden group-hover:block transition duration-200 animate-scale-in">
                  <div className="bg-white shadow-xl rounded-xl border border-gray-100 py-2 text-sm text-gray-700" style={{ backgroundColor: "#ffffff" }}>
                    <p
                      onClick={() => navigate('/profile')}
                      className="px-4 py-2 hover:bg-gray-50 hover:text-black cursor-pointer transition"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/profile') }}
                      aria-label="Go to My Profile"
                    >
                      My Profile
                    </p>
                    <p 
                      onClick={() => navigate('/address')} 
                      className="px-4 py-2 hover:bg-gray-50 hover:text-black cursor-pointer transition"
                    >
                      Saved Addresses
                    </p>
                    <p 
                      onClick={() => navigate('/orders')} 
                      className="px-4 py-2 hover:bg-gray-50 hover:text-black cursor-pointer transition"
                    >
                      Orders
                    </p>
                    <div className="border-t border-gray-100 my-1"></div>
                    <p 
                      onClick={logout} 
                      className="px-4 py-2 hover:bg-gray-50 text-red-500 hover:text-red-600 cursor-pointer transition"
                    >
                      Logout
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition relative focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-1 right-1 min-w-4 h-4 px-1 flex items-center justify-center bg-black text-white font-semibold text-[9px] rounded-full shadow-sm transition">
                {getCartCount()}
              </span>
            </Link>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setVisible(true)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition focus:outline-none"
              aria-label="Open Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Render Mobile Sidebar via React Portal to Document Body to prevent CSS Backdrop-Filter inheritance */}
      {typeof document !== "undefined" &&
        createPortal(
          <div
            className={`fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md transition-opacity duration-300 md:hidden ${
              visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setVisible(false)}
          >
            {/* 100% Solid Opaque Mobile Menu Drawer */}
            <div
              className={`fixed top-0 right-0 bottom-0 w-3/4 max-w-xs bg-white text-gray-900 border-l border-gray-200 p-6 flex flex-col gap-6 shadow-2xl transition-transform duration-300 ease-in-out ${
                visible ? "translate-x-0" : "translate-x-full"
              }`}
              style={{ backgroundColor: "#ffffff", opacity: 1, zIndex: 10000 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <span className="font-extrabold text-xl tracking-tight text-gray-900">Navigation Menu</span>
                <button
                  onClick={() => setVisible(false)}
                  className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 hover:text-black transition focus:outline-none"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="flex flex-col gap-3">
                <NavLink
                  onClick={() => setVisible(false)}
                  className={({ isActive }) =>
                    `py-3.5 px-4 rounded-xl text-sm font-bold tracking-wider transition-all duration-200 ${
                      isActive
                        ? "bg-black text-white shadow-lg"
                        : "text-gray-800 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                  to="/"
                >
                  HOME
                </NavLink>
                <NavLink
                  onClick={() => setVisible(false)}
                  className={({ isActive }) =>
                    `py-3.5 px-4 rounded-xl text-sm font-bold tracking-wider transition-all duration-200 ${
                      isActive
                        ? "bg-black text-white shadow-lg"
                        : "text-gray-800 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                  to="/collection"
                >
                  COLLECTION
                </NavLink>
                <NavLink
                  onClick={() => setVisible(false)}
                  className={({ isActive }) =>
                    `py-3.5 px-4 rounded-xl text-sm font-bold tracking-wider transition-all duration-200 ${
                      isActive
                        ? "bg-black text-white shadow-lg"
                        : "text-gray-800 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                  to="/about"
                >
                  ABOUT
                </NavLink>
                <NavLink
                  onClick={() => setVisible(false)}
                  className={({ isActive }) =>
                    `py-3.5 px-4 rounded-xl text-sm font-bold tracking-wider transition-all duration-200 ${
                      isActive
                        ? "bg-black text-white shadow-lg"
                        : "text-gray-800 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                  to="/contact"
                >
                  CONTACT
                </NavLink>
              </nav>

              {/* Drawer Footer Branding */}
              <div className="mt-auto pt-6 border-t border-gray-200 text-center">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Forever Luxury Fashion</p>
                <p className="text-[11px] text-gray-400 mt-1">Premium Shopping Experience</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Navbar;
