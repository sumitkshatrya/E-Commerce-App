import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
  const subtotal = getCartAmount();
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee;

  return (
    <div className="w-full bg-premium-card border border-premium rounded-3xl p-6 shadow-premium">
      <div className="mb-4 text-left">
        <Title text1={'ORDER'} text2={'SUMMARY'} />
      </div>

      <div className="flex flex-col gap-4 text-sm">
        {/* Subtotal */}
        <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
          <span>Subtotal</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {currency}{subtotal.toFixed(2)}
          </span>
        </div>
        
        <div className="border-t border-premium" />
        
        {/* Shipping */}
        <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
          <span>Estimated Shipping</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {subtotal === 0 ? `${currency}0.00` : `${currency}${Number(delivery_fee).toFixed(2)}`}
          </span>
        </div>
        
        <div className="border-t border-premium" />
        
        {/* Total */}
        <div className="flex justify-between items-center text-base pt-1">
          <span className="font-bold text-gray-900 dark:text-white">Total</span>
          <span className="font-extrabold text-xl text-black dark:text-white">
            {currency}{total.toFixed(2)}
          </span>
        </div>

        {/* Security badge note */}
        <div className="mt-2 p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium flex items-center gap-2.5 text-xs text-gray-500 dark:text-gray-400">
          <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>Encrypted 256-bit SSL secure checkout</span>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
