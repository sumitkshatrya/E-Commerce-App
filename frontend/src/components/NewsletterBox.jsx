import { useState } from 'react';
import { toast } from 'react-toastify';

const NewsletterBox = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (email) {
      setSubscribed(true);
      toast.success('Thank you for subscribing! Check your inbox for 20% off.');
      setEmail('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-16 p-8 sm:p-14 bg-gradient-to-br from-gray-50 via-white to-gray-100/50 dark:from-gray-900/60 dark:via-gray-900/40 dark:to-gray-950/80 border border-premium rounded-3xl shadow-premium text-center relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <span className="px-3 py-1 text-[11px] font-semibold tracking-wider uppercase bg-gray-900/5 dark:bg-white/10 text-gray-800 dark:text-gray-200 rounded-full inline-block mb-4">
        VIP Access
      </span>

      <h2 className="text-2xl sm:text-4xl font-serif font-bold text-gray-900 dark:text-white">
        Subscribe Now & Get 20% Off
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
        Be the first to know about private sales, new drops, and receive exclusive promo codes directly to your inbox.
      </p>
      
      {subscribed ? (
        <div className="mt-8 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm font-medium animate-scale-in max-w-md mx-auto">
          ✓ You are successfully subscribed! Welcome to the family.
        </div>
      ) : (
        <form 
          onSubmit={onSubmitHandler} 
          className="w-full sm:max-w-md flex flex-col sm:flex-row items-stretch gap-3 mx-auto mt-8 z-10 relative"
        >
          <input 
            className="flex-1 px-5 py-3.5 rounded-2xl border border-premium bg-white dark:bg-gray-950 text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition-all duration-200 placeholder-gray-400" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address" 
            required
          />
          <button 
            type="submit" 
            className="bg-black dark:bg-white text-white dark:text-black font-semibold text-xs tracking-wider uppercase px-8 py-3.5 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
};

export default NewsletterBox;
