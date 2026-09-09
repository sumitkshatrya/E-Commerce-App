import { useContext, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import RelatedProduct from '../components/RelatedProduct';
import { toast } from 'react-toastify';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [reviewHelpfulCount, setReviewHelpfulCount] = useState({ 1: 14, 2: 8, 3: 5 });

  const fetchProductData = async () => {
    const item = products.find((p) => p._id === productId);
    if (item) {
      setProductData(item);
      setImage(item.image[0]);
      setSize('');
      setQuantity(1);
    }
  };

  useEffect(() => {
    fetchProductData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId, products]);

  const handleAddToCart = () => {
    if (!size) {
      toast.error('Please select a size before adding to cart');
      return;
    }
    // Add quantity items
    for (let i = 0; i < quantity; i++) {
      addToCart(productData._id, size);
    }
    toast.success(`Added ${quantity} item${quantity > 1 ? 's' : ''} (${size}) to your cart!`);
  };

  const handleBuyNow = () => {
    if (!size) {
      toast.error('Please select a size before checkout');
      return;
    }
    addToCart(productData._id, size);
    navigate('/cart');
  };

  const toggleHelpful = (id) => {
    setReviewHelpfulCount((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
    toast.info('Thank you for your feedback!');
  };

  return productData ? (
    <div className="pt-6 animate-fade-in text-gray-900 dark:text-gray-100 max-w-7xl mx-auto pb-16">
      
      {/* ------- Breadcrumb Navigation ------- */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-8 overflow-x-auto pb-1">
        <Link to="/" className="hover:text-black dark:hover:text-white transition">Home</Link>
        <span>/</span>
        <Link to="/collection" className="hover:text-black dark:hover:text-white transition">Collection</Link>
        <span>/</span>
        <span className="capitalize">{productData.category}</span>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium truncate max-w-[200px]">{productData.name}</span>
      </nav>

      {/* ------- Main Product View Layout ------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

        {/* Left Column: Interactive Image Gallery (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          
          {/* Thumbnails List */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto justify-start gap-3 md:w-24 w-full shrink-0 max-h-[560px] pb-2 md:pb-0 scrollbar-thin">
            {productData.image.map((item, index) => (
              <button 
                onClick={() => setImage(item)} 
                key={index} 
                className={`relative w-20 md:w-full aspect-square rounded-2xl overflow-hidden border bg-gray-100 dark:bg-gray-900 transition-all duration-200 shrink-0 cursor-pointer focus:outline-none ${item === image ? 'border-black dark:border-white ring-2 ring-black/10 dark:ring-white/20 scale-95' : 'border-premium opacity-70 hover:opacity-100'}`}
                aria-label={`View thumbnail ${index + 1}`}
              >
                <img src={item} className="w-full h-full object-cover" alt="" />
                {item === image && (
                  <div className="absolute inset-0 bg-black/10 dark:bg-white/10" />
                )}
              </button>
            ))}
          </div>

          {/* Main Showcase Frame */}
          <div className="flex-1 aspect-[3/4] rounded-3xl border border-premium overflow-hidden bg-gray-100 dark:bg-gray-900/60 shadow-premium relative group">
            <img 
              className={`w-full h-full object-cover transition-transform duration-700 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105 cursor-zoom-in'}`} 
              src={image} 
              alt={productData.name} 
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-none">
              {(productData.bestseller || productData.bestSeller) && (
                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-black/80 dark:bg-white/90 text-white dark:text-black backdrop-blur-md rounded-full shadow-md">
                  ★ Bestseller
                </span>
              )}
              <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider bg-emerald-500/90 text-white backdrop-blur-md rounded-full shadow-md">
                100% Genuine
              </span>
            </div>

            {/* Expand / Hint overlay */}
            <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
              <span className="px-3 py-1.5 text-xs font-medium bg-black/60 dark:bg-white/60 text-white dark:text-black backdrop-blur-md rounded-xl shadow-lg flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
                Click to Zoom
              </span>
            </div>
          </div>

        </div>
        
        {/* Right Column: Product Purchase Info (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-7">
          
          {/* Title & Metadata Header */}
          <div className="space-y-3 border-b border-premium pb-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  In Stock & Ready to Ship
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => {
                  setIsWishlisted(!isWishlisted);
                  toast.info(!isWishlisted ? 'Saved to wishlist!' : 'Removed from wishlist');
                }}
                className={`p-2.5 rounded-full border border-premium transition-all duration-200 cursor-pointer focus:outline-none ${isWishlisted ? 'bg-red-50 dark:bg-red-950/30 text-red-500 border-red-200 dark:border-red-800' : 'bg-premium-card text-gray-400 hover:text-red-500'}`}
                aria-label="Toggle Wishlist"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-gray-900 dark:text-white leading-tight font-bold">
              {productData.name}
            </h1>
            
            {/* Reviews Rating Badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs font-bold text-gray-900 dark:text-white">4.9 / 5.0</span>
              <span className="text-xs text-gray-400">•</span>
              <button 
                onClick={() => setActiveTab('reviews')} 
                className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:underline"
              >
                128 Customer Reviews
              </button>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                {currency}{productData.price.toFixed(2)}
              </span>
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md">
                Taxes Included
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Free express delivery on orders over {currency}50.00
            </p>
          </div>

          {/* Product Overview Summary */}
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
            {productData.description}
          </p>

          {/* Size Selector */}
          <div className="space-y-3.5 pt-2 border-t border-premium">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-wider uppercase text-gray-900 dark:text-white">
                Select Size
              </h3>
              {size ? (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  Selected: <strong>{size}</strong>
                </span>
              ) : (
                <span className="text-xs text-red-500 font-medium">Please select a size</span>
              )}
            </div>

            <div className="flex gap-3 flex-wrap">
              {productData.sizes.map((item, index) => (
                <button 
                  onClick={() => setSize(item)} 
                  className={`min-w-12 h-12 px-3 rounded-2xl border text-sm font-bold tracking-wide flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none ${item === size ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-lg scale-105' : 'bg-premium-card border-premium text-gray-800 dark:text-gray-200 hover:border-black/50 dark:hover:border-white/50'}`} 
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Stepper & Actions */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold tracking-wider uppercase text-gray-900 dark:text-white shrink-0">
                Quantity:
              </span>
              <div className="flex items-center border border-premium bg-premium-card rounded-2xl h-11 overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 h-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 font-bold transition focus:outline-none"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 text-sm font-bold text-gray-900 dark:text-white min-w-[28px] text-center">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 h-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 font-bold transition focus:outline-none"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons (Add to Cart & Buy Now) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button 
                onClick={handleAddToCart} 
                className="w-full bg-black dark:bg-white text-white dark:text-black font-bold tracking-wider text-sm py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 cursor-pointer uppercase flex items-center justify-center gap-2.5 focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Add To Cart</span>
              </button>

              <button 
                onClick={handleBuyNow} 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold tracking-wider text-sm py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 cursor-pointer uppercase flex items-center justify-center gap-2 focus:outline-none"
              >
                <span>Buy Now</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Trust Guarantees Grid */}
          <div className="border-t border-premium pt-6 grid grid-cols-1 gap-3.5 text-xs font-medium text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50/70 dark:bg-gray-900/40 border border-premium">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">100% Authentic Product</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Directly sourced & quality inspected</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50/70 dark:bg-gray-900/40 border border-premium">
              <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Cash On Delivery Available</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Pay safely at your doorstep</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50/70 dark:bg-gray-900/40 border border-premium">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Hassle-Free 7-Day Returns</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Instant pick-up & full refund policy</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ------ Tabs Section: Description, Specifications, Reviews ------ */}
      <div className="mt-20 border-t border-premium pt-10">
        <div className="flex border-b border-premium mb-8 gap-4 overflow-x-auto pb-1 scrollbar-none">
          <button 
            onClick={() => setActiveTab('description')}
            className={`pb-4 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap ${activeTab === 'description' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
          >
            Description & Details
          </button>
          <button 
            onClick={() => setActiveTab('specs')}
            className={`pb-4 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap ${activeTab === 'specs' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
          >
            Specifications
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap ${activeTab === 'reviews' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
          >
            Customer Reviews (128)
          </button>
        </div>

        {/* Tab 1: Description */}
        {activeTab === 'description' && (
          <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-10 space-y-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300 shadow-premium animate-fade-in">
            <h3 className="text-lg font-serif font-bold text-gray-900 dark:text-white">
              About {productData.name}
            </h3>
            <p>
              Crafted from premium quality fabrics, this piece is tailored for supreme daily comfort and timeless elegance. Every seam is reinforced for extra durability while retaining a soft, breathable texture against the skin.
            </p>
            <p>
              Pair it with casual trousers or denim for an effortless daytime look, or layer it with outerwear for refined evening styling.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-premium">
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <p className="font-bold text-xs uppercase text-gray-900 dark:text-white mb-1">Premium Fabric</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">100% Breathable Organic Blend</p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <p className="font-bold text-xs uppercase text-gray-900 dark:text-white mb-1">Tailored Fit</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Modern silhouette designed for comfort</p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <p className="font-bold text-xs uppercase text-gray-900 dark:text-white mb-1">Easy Care</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Machine washable & fade resistant</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Specifications */}
        {activeTab === 'specs' && (
          <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-10 shadow-premium animate-fade-in">
            <h3 className="text-lg font-serif font-bold text-gray-900 dark:text-white mb-6">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Category</span>
                <span className="font-bold text-gray-900 dark:text-white capitalize">{productData.category}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Type</span>
                <span className="font-bold text-gray-900 dark:text-white capitalize">{productData.subCategory}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Available Sizes</span>
                <span className="font-bold text-gray-900 dark:text-white">{productData.sizes.join(', ')}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Item ID</span>
                <span className="font-bold text-gray-900 dark:text-white font-mono text-xs">{productData._id}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Care Instructions</span>
                <span className="font-bold text-gray-900 dark:text-white">Cold Wash, Do Not Bleach</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Country of Origin</span>
                <span className="font-bold text-gray-900 dark:text-white">Designed in USA</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Customer Reviews */}
        {activeTab === 'reviews' && (
          <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-10 space-y-8 shadow-premium animate-fade-in">
            {/* Reviews Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-premium items-center">
              <div className="md:col-span-4 text-center md:text-left space-y-1">
                <div className="text-5xl font-extrabold text-gray-900 dark:text-white">4.9</div>
                <div className="flex justify-center md:justify-start text-amber-400 text-lg">★★★★★</div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Based on 128 verified ratings</p>
              </div>

              {/* Breakdown Bars */}
              <div className="md:col-span-8 space-y-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-12 text-right font-medium">5 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div className="h-full bg-amber-400 w-[92%]" />
                  </div>
                  <span className="w-8 font-semibold">92%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 text-right font-medium">4 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div className="h-full bg-amber-400 w-[6%]" />
                  </div>
                  <span className="w-8 font-semibold">6%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 text-right font-medium">3 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div className="h-full bg-amber-400 w-[2%]" />
                  </div>
                  <span className="w-8 font-semibold">2%</span>
                </div>
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-6">
              {/* Review Item 1 */}
              <div className="border-b border-premium pb-6 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-xs flex items-center justify-center">
                      AM
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">Alex M.</p>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">✓ Verified Buyer</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">2 days ago</span>
                </div>
                <div className="text-amber-400 text-xs">★★★★★</div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Fantastic fit and quality! Fits true to size and fabric feels incredibly soft. The stitching around the edges is top tier. Will definitely buy again!
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button 
                    onClick={() => toggleHelpful(1)}
                    className="text-xs text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-premium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    👍 Helpful ({reviewHelpfulCount[1]})
                  </button>
                </div>
              </div>

              {/* Review Item 2 */}
              <div className="border-b border-premium pb-6 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold text-xs flex items-center justify-center">
                      SK
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">Sarah K.</p>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">✓ Verified Buyer</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">1 week ago</span>
                </div>
                <div className="text-amber-400 text-xs">★★★★★</div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Fast delivery! Love the color accuracy compared to the website photo. Super comfortable for all day wear.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button 
                    onClick={() => toggleHelpful(2)}
                    className="text-xs text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-premium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    👍 Helpful ({reviewHelpfulCount[2]})
                  </button>
                </div>
              </div>

              {/* Review Item 3 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">
                      DL
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">David L.</p>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">✓ Verified Buyer</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">2 weeks ago</span>
                </div>
                <div className="text-amber-400 text-xs">★★★★★</div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Exceeded expectations. Customer service was super responsive when I inquired about sizing. Highly recommended!
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button 
                    onClick={() => toggleHelpful(3)}
                    className="text-xs text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-premium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    👍 Helpful ({reviewHelpfulCount[3]})
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* ------- Related Products Section ------- */}
      <div className="mt-20">
        <RelatedProduct category={productData.category} subCategory={productData.subCategory}/>
      </div>
   
    </div>
  ) : (
    /* ------- Shimmer / Loading Skeleton ------- */
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-10 animate-pulse">
      <div className="w-48 h-4 rounded-md bg-gray-200 dark:bg-gray-800 shimmer" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-3 md:w-24 w-full">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-20 md:w-full aspect-square rounded-2xl bg-gray-200 dark:bg-gray-800 shimmer" />
            ))}
          </div>
          <div className="flex-1 aspect-[3/4] rounded-3xl bg-gray-200 dark:bg-gray-800 shimmer" />
        </div>
        <div className="lg:col-span-5 space-y-6">
          <div className="w-32 h-6 rounded-full bg-gray-200 dark:bg-gray-800 shimmer" />
          <div className="w-3/4 h-10 rounded-xl bg-gray-200 dark:bg-gray-800 shimmer" />
          <div className="w-24 h-8 rounded-lg bg-gray-200 dark:bg-gray-800 shimmer" />
          <div className="w-full h-24 rounded-2xl bg-gray-200 dark:bg-gray-800 shimmer" />
          <div className="w-full h-14 rounded-2xl bg-gray-200 dark:bg-gray-800 shimmer" />
        </div>
      </div>
    </div>
  );
};

export default Product;
