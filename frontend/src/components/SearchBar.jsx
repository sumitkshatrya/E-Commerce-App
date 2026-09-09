import { useContext, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (showSearch && !location.pathname.includes('collection')) {
      navigate('/collection');
    }
  }, [showSearch, location.pathname, navigate]);

  return showSearch ? (
    <div className="w-full glass border-b border-premium transition-all duration-300 animate-slide-up sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Search Input Container */}
        <div className="flex-1 max-w-xl mx-auto flex items-center gap-3 bg-white/90 dark:bg-gray-900/90 border border-premium px-4 py-2.5 rounded-full shadow-sm transition duration-200">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 outline-none focus:outline-none bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-medium"
            type="text"
            placeholder="Search products by title, category, or style..."
            autoFocus
          />
          {search && (
            <button 
              onClick={() => setSearch('')}
              className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition focus:outline-none"
              aria-label="Clear Search"
            >
              <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={() => setShowSearch(false)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition focus:outline-none"
          aria-label="Close search"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  ) : null;
};

export default SearchBar;
