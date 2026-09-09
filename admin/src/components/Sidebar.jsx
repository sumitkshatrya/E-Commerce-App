import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen w-64 bg-white border-r border-gray-200/80 p-5 z-50 flex flex-col justify-between
        transform transition-transform duration-300 ease-in-out shadow-xl md:shadow-none
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-100 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-md">
                <img src={assets.logo} className="w-6 h-auto brightness-200 filter" alt="Logo" />
              </div>
              <div>
                <h2 className="font-bold text-sm text-gray-900 leading-tight">Forever Admin</h2>
                <p className="text-[11px] font-semibold text-gray-400">Operations Suite</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition"
              aria-label="Close navigation"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Catalog Operations Section */}
          <div className="space-y-6">
            <div>
              <p className="px-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-gray-400 mb-2">
                Store Catalog
              </p>
              <nav className="space-y-1">
                <NavLink
                  to="/list"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                  Product Inventory
                </NavLink>

                <NavLink
                  to="/add"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Add Product
                </NavLink>

                <NavLink
                  to="/orders"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Orders Management
                </NavLink>
              </nav>
            </div>

            {/* Customer Support & Intelligence */}
            <div>
              <p className="px-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-gray-400 mb-2">
                Support & Intelligence
              </p>
              <nav className="space-y-1">
                <NavLink
                  to="/support"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Support Inbox
                </NavLink>

                <NavLink
                  to="/support-analytics"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-black"
                    }`
                  }
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Support Analytics
                </NavLink>
              </nav>
            </div>
          </div>
        </div>

        {/* Footer Info Box */}
        <div className="pt-4 border-t border-gray-100">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-bold text-gray-900">v2.4 Executive Build</p>
            <p className="text-[11px] text-gray-500 mt-0.5">Connected to Live Backend</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
