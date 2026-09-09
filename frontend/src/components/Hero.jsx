import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-premium bg-gradient-to-br from-gray-50 via-white to-gray-100/70 dark:from-gray-900/60 dark:via-gray-900/40 dark:to-gray-950/80 shadow-premium flex flex-col md:flex-row items-stretch min-h-[460px] md:min-h-[520px] my-6 animate-fade-in">
      
      {/* Decorative Radial Lighting */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/10 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:16px_24px] pointer-events-none" />

      {/* Left Editorial Text Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 z-10">
        <div className="space-y-6 max-w-md">
          {/* Top Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gray-900/5 dark:bg-white/10 border border-gray-900/10 dark:border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="font-medium text-xs tracking-widest text-gray-800 dark:text-gray-200 uppercase">
              New Season 2026 Collection
            </p>
          </div>

          {/* Main Editorial Header */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gray-900 dark:text-white leading-[1.1] tracking-tight">
            Elevate Your <br />
            <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent font-sans font-bold">
              Everyday Style
            </span>
          </h1>

          {/* Subtext description */}
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm">
            Discover premium crafted garments and accessories tailored for seamless elegance, modern comfort, and effortless aesthetic appeal.
          </p>

          {/* Call-to-Action Link Buttons */}
          <div className="pt-2 flex items-center gap-4 flex-wrap">
            <Link 
              to="/collection" 
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
            >
              <span>Explore Collection</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Right Asset Showcase Section */}
      <div className="w-full md:w-1/2 relative h-[320px] md:h-auto overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-gray-50/80 via-transparent to-transparent dark:from-gray-900/60 pointer-events-none z-10" />
        <img
          src={assets.hero_img}
          alt="Modern fashion arrivals banner"
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-1000 ease-out"
        />

        {/* Overlay Floating Feature Card */}
        <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-3 p-3.5 rounded-2xl glass border border-premium shadow-xl backdrop-blur-xl">
          <div className="w-10 h-10 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-sm">
            ★ 4.9
          </div>
          <div>
            <p className="text-xs font-bold text-gray-900 dark:text-white">Rated #1 Fashion Brand</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">Trusted by 10,000+ Customers</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;