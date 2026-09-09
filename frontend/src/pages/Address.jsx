import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import AddressModal from '../components/AddressModal';



const STORAGE_KEY = 'user_saved_addresses';

const Address = ({ embedded = false }) => {
  const [addresses, setAddresses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Load addresses on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setAddresses(JSON.parse(saved));
      } else {
        setAddresses([]);
      }
    } catch {
      setAddresses([]);
    }
  }, []);

  // Helper to persist to localStorage
  const updateAndSaveAddresses = (newAddresses) => {
    setAddresses(newAddresses);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newAddresses));
    } catch (e) {
      console.error('Failed to save addresses:', e);
    }
  };

  const handleOpenAddModal = () => {
    setEditingAddress(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (addr) => {
    setEditingAddress(addr);
    setIsModalOpen(true);
  };

  const handleDeleteAddress = (id) => {
    const target = addresses.find((a) => a.id === id);
    const updated = addresses.filter((a) => a.id !== id);

    // If deleted address was default and remaining addresses exist, set first remaining as default
    if (target?.isDefault && updated.length > 0) {
      updated[0].isDefault = true;
    }

    updateAndSaveAddresses(updated);
    toast.success('Address deleted successfully');
  };

  const handleSetDefault = (id) => {
    const updated = addresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    updateAndSaveAddresses(updated);
    toast.success('Primary default address updated');
  };

  const handleSaveModal = (formData) => {
    let updated;

    if (editingAddress) {
      
      updated = addresses.map((address) => {
        if (address.id === editingAddress.id) {
          return {
            ...address,
            ...formData,
            isDefault: Boolean(formData.isDefault),
          };
        }

        return formData.isDefault
          ? { ...address, isDefault: false }
          : address;
      });

      
      if (
        updated.length > 0 &&
        !updated.some((address) => address.isDefault)
      ) {
        updated[0] = { ...updated[0], isDefault: true };
      }

      toast.success('Address updated successfully');
    } else {
      
      const newAddr = {
        ...formData,
        id: `addr_${Date.now()}`,
        isDefault: addresses.length === 0 || Boolean(formData.isDefault),
      };

     
      const existingAddresses = newAddr.isDefault
        ? addresses.map((address) => ({
            ...address,
            isDefault: false,
          }))
        : addresses;

      updated = [...existingAddresses, newAddr];

      toast.success(
        newAddr.isDefault
          ? 'New address added as default successfully'
          : 'New address added successfully'
      );
    }

    updateAndSaveAddresses(updated);
    setIsModalOpen(false);
    setEditingAddress(null);
  };


  const containerClass = embedded
    ? 'space-y-6 animate-fade-in'
    : 'min-h-[70vh] py-8 text-gray-900 dark:text-gray-100 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in';

  return (
    <div className={containerClass}>
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
            Saved Delivery Addresses
          </h2>
          <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">
            Manage your primary shipping and billing locations for 1-click checkout.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-gray-900 dark:bg-white text-white dark:text-black font-extrabold text-xs px-6 py-3.5 rounded-2xl shadow-lg hover:bg-black dark:hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer self-start sm:self-auto flex items-center gap-2 tracking-wide uppercase"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          <span>Add New Address</span>
        </button>
      </div>

      {/* Addresses Grid */}
      {addresses.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-3xl p-12 text-center text-gray-500 dark:text-gray-400 text-sm shadow-lg space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center mx-auto text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
          </div>
          <h3 className="font-serif font-black text-lg text-gray-900 dark:text-white">No Saved Addresses Found</h3>
          <p className="text-xs font-medium max-w-sm mx-auto text-gray-500 dark:text-gray-400">
            You have not added any delivery addresses yet. Click "+ Add New Address" above to save your first shipping location.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`bg-white dark:bg-gray-900 border-2 rounded-3xl p-6 shadow-md hover:shadow-xl space-y-4 relative transition duration-300 ${
                addr.isDefault
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                  : 'border-gray-200 dark:border-gray-800'
              }`}
            >
              {/* Card Header Badges */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
                  {addr.type || 'HOME'}
                </span>
                {addr.isDefault && (
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                    ✓ Default Address
                  </span>
                )}
              </div>

              {/* Address Details */}
              <div className="text-sm space-y-1 text-gray-800 dark:text-gray-200 font-semibold leading-relaxed">
                <p className="font-black text-gray-900 dark:text-white text-base">
                  {addr.firstName} {addr.lastName}
                </p>
                <p className="text-gray-700 dark:text-gray-300">{addr.street}</p>
                <p className="text-gray-700 dark:text-gray-300">
                  {addr.city}, {addr.state} {addr.zip}
                </p>
                <p className="text-gray-700 dark:text-gray-300 font-bold">{addr.country}</p>
                {addr.phone && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 pt-1 font-mono font-bold">
                    📞 {addr.phone}
                  </p>
                )}
              </div>

              {/* Action Buttons: Edit, Set Default, Delete */}
              <div className="pt-3 border-t-2 border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-extrabold">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleOpenEditModal(addr)}
                    className="text-gray-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline cursor-pointer flex items-center gap-1.5 transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    <span>Edit Details</span>
                  </button>

                  {!addr.isDefault && (
                    <>
                      <span className="text-gray-300 dark:text-gray-700">•</span>
                      <button
                        onClick={() => handleSetDefault(addr.id)}
                        className="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer transition"
                      >
                        Set as Default
                      </button>
                    </>
                  )}
                </div>

                {/* Delete Trash Icon Button */}
                <button
                  onClick={() => handleDeleteAddress(addr.id)}
                  title="Delete Address"
                  className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Address Form Modal */}
      <AddressModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAddress(null);
        }}
        onSave={handleSaveModal}
        initialData={editingAddress}
      />
    </div>
  );
};

export default Address;