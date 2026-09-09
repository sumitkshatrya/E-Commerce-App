import { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../constants/adminConstants'
import { toast } from 'react-toastify'

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");

  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData()

      formData.append("name", name)
      formData.append("description", description)
      formData.append("category", category)
      formData.append("subCategory", subCategory)
      formData.append("price", price)
      formData.append("sizes", JSON.stringify(sizes))
      formData.append("bestSeller", bestSeller ? "true" : "false")

      image1 && formData.append("image1", image1)
      image2 && formData.append("image2", image2)
      image3 && formData.append("image3", image3)
      image4 && formData.append("image4", image4)

      const response = await axios.post(backendUrl + '/api/product/add', formData, { headers: { token } })

      if (response.data.success) {
        toast.success(response.data.message || "Product published successfully 🚀")
        setName('')
        setDescription('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
        setSizes([])
        setBestSeller(false)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Failed to publish product")
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200/80 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Create New Product</h1>
          <p className="text-xs text-gray-500 mt-1">Publish a luxury apparel item to your global e-commerce catalog.</p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-gray-600 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          Catalog Operations
        </div>
      </div>

      <form onSubmit={onSubmitHandler} className="space-y-8">
        {/* Section 1: Media Upload */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">Product Media</h2>
              <p className="text-xs text-gray-500 mt-0.5">Upload up to 4 high-resolution product showcase images.</p>
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step 1 of 4</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {[
              { img: image1, setImg: setImage1, id: "image1" },
              { img: image2, setImg: setImage2, id: "image2" },
              { img: image3, setImg: setImage3, id: "image3" },
              { img: image4, setImg: setImage4, id: "image4" }
            ].map(({ img, setImg, id }, i) => (
              <label
                key={id}
                htmlFor={id}
                className={`relative aspect-square border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 overflow-hidden group ${
                  img
                    ? "border-gray-900 bg-white"
                    : "border-gray-200 hover:border-gray-900 bg-slate-50/70 hover:bg-slate-100/70"
                }`}
              >
                {img ? (
                  <>
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`Upload ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                      Change Photo
                    </div>
                  </>
                ) : (
                  <div className="text-center p-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 shadow-sm mx-auto flex items-center justify-center text-gray-500 group-hover:text-gray-900 mb-2 transition">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-gray-700 block">Image {i + 1}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">{i === 0 ? "Primary Cover" : "Gallery Shot"}</span>
                  </div>
                )}
                <input
                  type="file"
                  id={id}
                  hidden
                  accept="image/*"
                  onChange={(e) => e.target.files[0] && setImg(e.target.files[0])}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Section 2: Core Details */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">Core Information</h2>
              <p className="text-xs text-gray-500 mt-0.5">Provide essential title and marketing description.</p>
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step 2 of 4</span>
          </div>

          <div className="space-y-4 pt-1">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Product Title <span className="text-red-500">*</span>
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="e.g. Classic Oversized Denim Jacket"
                className="w-full border border-gray-200 bg-gray-50/50 rounded-2xl px-4 py-3 text-sm text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Product Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail the fabric composition, craftsmanship, fit guidelines, and washing instructions..."
                className="w-full border border-gray-200 bg-gray-50/50 rounded-2xl px-4 py-3 text-sm text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none"
                rows={4}
                required
              />
            </div>
          </div>
        </div>

        {/* Section 3: Taxonomy & Pricing */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">Taxonomy & Pricing</h2>
              <p className="text-xs text-gray-500 mt-0.5">Assign department hierarchy and pricing structure.</p>
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step 3 of 4</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-200 bg-gray-50/50 rounded-2xl px-4 py-3 text-sm text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none cursor-pointer"
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Sub Category
              </label>
              <select
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full border border-gray-200 bg-gray-50/50 rounded-2xl px-4 py-3 text-sm text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none cursor-pointer"
              >
                <option value="Topwear">Topwear</option>
                <option value="Bottomwear">Bottomwear</option>
                <option value="Winterwear">Winterwear</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Product Price ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="149.00"
                className="w-full border border-gray-200 bg-gray-50/50 rounded-2xl px-4 py-3 text-sm text-gray-900 focus:bg-white focus:border-gray-900 transition outline-none font-bold"
                required
              />
            </div>
          </div>
        </div>

        {/* Section 4: Variants & Visibility */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">Variants & Marketing</h2>
              <p className="text-xs text-gray-500 mt-0.5">Select available size inventory and feature flags.</p>
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step 4 of 4</span>
          </div>

          <div className="space-y-5 pt-1">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                Select Available Sizes
              </label>
              <div className="flex gap-3 flex-wrap">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() =>
                      setSizes((prev) =>
                        prev.includes(size)
                          ? prev.filter((item) => item !== size)
                          : [...prev, size]
                      )
                    }
                    className={`w-12 h-12 rounded-2xl text-xs font-extrabold border transition-all duration-200 cursor-pointer ${
                      sizes.includes(size)
                        ? "bg-gray-900 text-white border-gray-900 shadow-md scale-105"
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-900 hover:text-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <label
                htmlFor="bestSeller"
                className="inline-flex items-center gap-3 p-4 rounded-2xl border border-gray-200 bg-gray-50/50 hover:bg-gray-100/50 cursor-pointer transition w-full sm:w-auto"
              >
                <input
                  type="checkbox"
                  id="bestSeller"
                  checked={bestSeller}
                  onChange={() => setBestSeller((prev) => !prev)}
                  className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-0 cursor-pointer"
                />
                <div>
                  <span className="text-sm font-bold text-gray-900 block">Feature in Bestseller Showcase</span>
                  <span className="text-xs text-gray-500 block">Highlight this item on the homepage featured section</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Submit Actions Bar */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold tracking-wider text-sm hover:shadow-xl hover:scale-[1.005] active:scale-[0.995] transition-all duration-200 uppercase shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Publishing Product to Catalog...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Publish Product to Store
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Add
