import { assets } from "../assets/assets";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ setToken, setIsOpen }) => {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/add":
        return "Add Product";
      case "/list":
        return "Product Inventory";
      case "/orders":
        return "Orders Management";
      case "/support":
        return "Support Inbox";
      case "/support-analytics":
        return "Support Analytics";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between transition-all duration-300">
      {/* Left Branding & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition focus:outline-none"
          aria-label="Open sidebar navigation"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/list" className="flex items-center gap-2.5 group">
          <img src={assets.logo} className="h-8 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-105" alt="Logo" />
        </Link>

        <span className="hidden sm:block text-gray-300 font-light">/</span>

        {/* Dynamic Breadcrumbs */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Admin</span>
          <span className="text-gray-300">›</span>
          <span className="text-sm font-bold text-gray-900">{getPageTitle()}</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Live Operational Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Store Online
        </div>

        {/* Quick Action Add Product Button */}
        <Link
          to="/add"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide shadow-sm hover:shadow transition duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Product
        </Link>

        <div className="h-5 w-px bg-gray-200 hidden sm:block" />

        {/* User Account / Logout */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-900 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            AD
          </div>
          <button
            onClick={() => setToken("")}
            className="px-3 py-1.5 text-xs font-semibold text-gray-700 hover:text-red-600 bg-gray-100 hover:bg-red-50 rounded-xl transition duration-200 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;