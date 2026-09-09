import axios from 'axios'
import { useEffect, useState } from 'react'
import { backendUrl, currency } from '../constants/adminConstants'
import { toast } from 'react-toastify'

const List = ({ token }) => {
  const [list, setList] = useState([])
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchList = async () => {
    setLoading(true)
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const removeProduct = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}" from inventory?`)) return;

    try {
      const response = await axios.post(backendUrl + '/api/product/remove', { id }, { headers: { token } })

      if (response.data.success) {
        toast.success(response.data.message || "Product removed from catalog")
        await fetchList();
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filteredList = list.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  })

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-gray-900">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-200/80 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Product Inventory</h1>
          <p className="text-xs text-gray-500 mt-1">Manage active catalog items, stock status, pricing, and listings.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <strong className="text-gray-900">{list.length}</strong> Products Listed
          </div>
        </div>
      </div>

      {/* Control Filters Bar */}
      <div className="bg-white border border-gray-200/80 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 bg-gray-50/50 text-xs text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider hidden lg:inline-block mr-1">Department:</span>
          {['All', 'Men', 'Women', 'Kids'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition duration-200 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-3xl border border-gray-200/80 p-5 space-y-4 shadow-sm animate-pulse">
              <div className="aspect-[4/3] bg-gray-100 rounded-2xl" />
              <div className="h-4 bg-gray-100 rounded-md w-3/4" />
              <div className="h-4 bg-gray-100 rounded-md w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredList.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-gray-200/80 rounded-3xl p-12 text-center space-y-3 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">No Products Found</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {search || categoryFilter !== 'All'
              ? 'No products match your active search filter. Try clearing filters.'
              : 'Your store catalog is currently empty. Click "+ Add Product" to publish your first item.'}
          </p>
        </div>
      ) : (
        /* Product Grid Cards */
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredList.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-300 p-4 flex flex-col justify-between group"
            >
              <div>
                {/* Image Showcase */}
                <div className="aspect-[4/3] rounded-2xl bg-slate-50/80 border border-gray-100 overflow-hidden mb-4 relative flex items-center justify-center p-3">
                  <img
                    src={item.image[0]}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  {item.bestSeller && (
                    <span className="absolute top-2.5 left-2.5 bg-amber-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                      ★ Bestseller
                    </span>
                  )}
                  <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-gray-200">
                    {item.category}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1 px-1">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 leading-snug group-hover:text-black">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
                    Sub Category: <span className="text-gray-700">{item.subCategory}</span>
                  </p>
                  <p className="text-lg font-black text-gray-900 pt-1">
                    {currency}{typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                  </p>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  In Stock
                </span>

                <button
                  onClick={() => removeProduct(item._id, item.name)}
                  className="px-3 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200/80 rounded-xl transition duration-200 cursor-pointer flex items-center gap-1"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default List
