import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const AddressModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    type: 'Home',
    firstName: '',
    lastName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'India',
    isDefault: false,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type || 'Home',
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        phone: initialData.phone || '',
        street: initialData.street || '',
        city: initialData.city || '',
        state: initialData.state || '',
        zip: initialData.zip || initialData.zipcode || '',
        country: initialData.country || 'India',
        isDefault: !!initialData.isDefault,
      });
    } else {
      setFormData({
        type: 'Home',
        firstName: '',
        lastName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'India',
        isDefault: false,
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/75 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center min-h-[100dvh] animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-3xl w-full max-w-xl shadow-2xl relative my-auto overflow-hidden flex flex-col max-h-[calc(100dvh-2rem)] sm:max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned High-Contrast Header */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b-2 border-gray-100 dark:border-gray-800 shrink-0 bg-white dark:bg-gray-900">
          <div>
            <h2 className="font-serif font-black text-xl text-gray-900 dark:text-white tracking-tight">
              {initialData ? 'Edit Delivery Address' : 'Add New Delivery Address'}
            </h2>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-0.5">
              Fill in your shipping details for fast 1-click checkout.
            </p>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-2 rounded-full text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Address Form Container */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          
          {/* Scrollable Form Body with High-Contrast Inputs */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-5 space-y-4 text-gray-900 dark:text-gray-100 scrollbar-thin">
            
            {/* Category Pills */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Address Label / Category
              </label>
              <div className="flex gap-2 flex-wrap">
                {['Home', 'Work / Office', 'Apartment', 'Other'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, type: t }))}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      formData.type === t
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-md ring-2 ring-black/20 dark:ring-white/20'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  First Name
                </label>
                <input
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Sumit"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Last Name
                </label>
                <input
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Kumar"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
            </div>

            {/* Phone & Street Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  required
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Street Address
                </label>
                <input
                  required
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="123 Fashion Blvd, Apt 4B"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
            </div>

            {/* City & State */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  City
                </label>
                <input
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Moradabad"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  State
                </label>
                <input
                  required
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Uttar Pradesh"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
            </div>

            {/* Zipcode & Country */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Zip / Postal Code
                </label>
                <input
                  required
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  placeholder="244001"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Country
                </label>
                <input
                  required
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="India"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-gray-900 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10 dark:focus:ring-white/10 transition"
                />
              </div>
            </div>

            {/* Set as Default Checkbox */}
            <div className="flex items-center gap-3 pt-2 pb-1">
              <input
                id="isDefault"
                name="isDefault"
                type="checkbox"
                checked={formData.isDefault}
                onChange={handleChange}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300 cursor-pointer"
              />
              <label htmlFor="isDefault" className="text-xs font-bold text-gray-800 dark:text-gray-200 cursor-pointer">
                Set as primary default delivery address
              </label>
            </div>

          </div>

          {/* Sticky High-Contrast Action Footer */}
          <div className="px-6 py-4 border-t-2 border-gray-100 dark:border-gray-800 shrink-0 bg-gray-50 dark:bg-gray-800/90 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-7 py-2.5 rounded-xl text-xs font-extrabold bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-black dark:hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg cursor-pointer tracking-wide uppercase"
            >
              {initialData ? 'Save Changes' : 'Add Address'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AddressModal;