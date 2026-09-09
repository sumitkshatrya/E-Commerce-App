import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price, bestseller }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link 
      className="group relative flex flex-col h-full bg-premium-card border border-premium rounded-2xl overflow-hidden shadow-premium shadow-premium-hover transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus-visible:outline-none focus:ring-0 select-none" 
      to={`/product/${id}`}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-800/60 overflow-hidden border-b border-gray-100 dark:border-gray-800/40">
        {/* Bestseller Badge */}
        {bestseller && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-black/80 dark:bg-white/90 text-white dark:text-black backdrop-blur-md rounded-full shadow-sm">
            Bestseller
          </span>
        )}

        {/* Primary Image */}
        <img 
          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${image[1] ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-110'}`} 
          src={image[0]} 
          alt={name} 
          loading="lazy"
        />

        {/* Secondary Image on Hover */}
        {image[1] && (
          <img 
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-105 transition-all duration-700 ease-out" 
            src={image[1]} 
            alt={name} 
            loading="lazy"
          />
        )}

        {/* Quick View Floating Action Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-3 pointer-events-none">
          <span className="px-4 py-2 text-xs font-semibold bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-md rounded-xl shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            View Details →
          </span>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
        <h3 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-2 leading-snug group-hover:text-black dark:group-hover:text-white transition-colors duration-200">
          {name}
        </h3>
        
        <div className="flex items-center justify-between pt-1">
          <p className="text-base font-bold text-gray-900 dark:text-white">
            {currency}{typeof price === 'number' ? price.toFixed(2) : price}
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium group-hover:translate-x-0.5 transition-transform duration-200">
            Explore →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
