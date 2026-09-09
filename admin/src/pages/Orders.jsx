import { useEffect, useCallback, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../constants/adminConstants";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchAllOrders = useCallback(async () => {
    if (!token) return;
    setLoading(true);

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders?.slice().reverse?.() || []);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  }, [token]);

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: newStatus },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(`Order status updated to "${newStatus}"`);
        await fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.message || "Failed to update order status");
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      fetchAllOrders();
    }, 0);

    return () => clearTimeout(id);
  }, [fetchAllOrders]);

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "All") return true;
    return order.status === activeTab;
  });

  const totalRevenue = orders.reduce((acc, order) => acc + (Number(order.amount) || 0), 0);
  const paidCount = orders.filter((o) => o.payment).length;
  const pendingCount = orders.length - paidCount;

  return (
    <div className="w-full max-w-full min-w-0 space-y-4 sm:space-y-6 animate-fade-in pb-12 text-gray-900 overflow-x-hidden">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200/80 pb-4 min-w-0">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight leading-tight break-words">Orders Management</h1>
          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">Track customer purchases, payment verification, and fulfillment progress.</p>
        </div>
        <button
          onClick={fetchAllOrders}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-sm cursor-pointer flex items-center justify-center gap-2 shrink-0"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M160 80v48a8 8 0 0 1-8 8H104m0 0L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span>Refresh Orders</span>
        </button>
      </div>

      {/* Overview Stat Highlights - 2x2 Grid on Mobile, 4-col on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 min-w-0">
        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm min-w-0">
          <p className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-gray-400 truncate">Total Orders</p>
          <p className="text-lg sm:text-2xl font-black text-gray-900 mt-1 truncate">{orders.length}</p>
        </div>
        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm min-w-0">
          <p className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-gray-400 truncate">Gross Revenue</p>
          <p className="text-lg sm:text-2xl font-black text-gray-900 mt-1 truncate">{currency}{totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm min-w-0">
          <p className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 truncate">Paid Orders</p>
          <p className="text-lg sm:text-2xl font-black text-emerald-900 mt-1 truncate">{paidCount}</p>
        </div>
        <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm min-w-0">
          <p className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-amber-700 truncate">Pending Payments</p>
          <p className="text-lg sm:text-2xl font-black text-amber-900 mt-1 truncate">{pendingCount}</p>
        </div>
      </div>

      {/* Filter Tabs Bar (Horizontally Scrollable) */}
      <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-sm flex items-center gap-1.5 overflow-x-auto max-w-full min-w-0 overscroll-x-contain scrollbar-none">
        {["All", "OrderPlaced", "Packing", "Shipped", "Out for delivery", "Delivered"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-2xl text-xs font-bold transition duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab
                ? "bg-gray-900 text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-100 hover:text-black"
            }`}
          >
            {tab === "OrderPlaced" ? "Placed" : tab}
            <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === tab ? "bg-white/20 text-white" : "bg-gray-100 text-gray-700"
            }`}>
              {tab === "All" ? orders.length : orders.filter(o => o.status === tab).length}
            </span>
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200/80 p-4 sm:p-6 space-y-4 shadow-sm animate-pulse">
                <div className="h-4 bg-gray-100 rounded-md w-1/3" />
                <div className="h-4 bg-gray-100 rounded-md w-2/3" />
              </div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center text-gray-500 text-sm shadow-sm space-y-2">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto text-gray-400 mb-3">
              <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-gray-900">No Orders in this View</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">There are currently no customer orders matching the "{activeTab}" filter.</p>
          </div>
        ) : (
          filteredOrders.map((order, index) => (
            <div
              key={order._id || index}
              className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200/80 p-3.5 sm:p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(40px,0.4fr)_minmax(0,2fr)_minmax(160px,1.2fr)_minmax(100px,1fr)_minmax(140px,1.2fr)] gap-3.5 sm:gap-6 items-start shadow-sm hover:shadow-md transition duration-300 min-w-0 overflow-hidden"
            >
              {/* 1. Order Parcel Icon */}
              <div className="flex items-center justify-between md:justify-start gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-50 border border-gray-200 flex items-center justify-center shrink-0">
                  <img className="w-5 sm:w-6 opacity-80" src={assets.parcel_icon} alt="Parcel" />
                </div>
                <span className="xl:hidden text-xs font-bold text-gray-400">
                  #{order._id ? order._id.slice(-6).toUpperCase() : index + 1}
                </span>
              </div>

              {/* 2. Order Items & Customer Address */}
              <div className="space-y-3 min-w-0 break-words">
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 mb-1">Purchased Items</p>
                  {order.items.map((item, i) => (
                    <p key={i} className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug break-words">
                      <span>{item.name}</span> × {item.quantity}
                      <span className="text-gray-500 text-xs font-normal"> ({item.size})</span>
                    </p>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-3 space-y-1">
                  <p className="font-bold text-xs sm:text-sm text-gray-900 break-words">
                    Customer: {order.address?.firstName || 'Valued'} {order.address?.lastName || 'Customer'}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed break-words">
                    📍 {order.address?.street}, {order.address?.city}, {order.address?.state}, {order.address?.country} - {order.address?.zipcode || order.address?.zip}
                  </p>
                  {order.address?.phone && (
                    <p className="text-xs font-semibold text-gray-700">
                      📞 {order.address.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* 3. Order Details Box */}
              <div className="text-xs text-gray-500 space-y-2 font-medium bg-slate-50/80 p-3.5 sm:p-4 rounded-2xl border border-gray-100 min-w-0">
                <p className="flex justify-between items-center gap-2 min-w-0">
                  <span>Items Count:</span>
                  <strong className="text-gray-900 font-bold">{order.items?.length || 0}</strong>
                </p>
                <p className="flex justify-between items-center gap-2 min-w-0">
                  <span>Payment Method:</span>
                  <strong className="text-gray-900 font-bold uppercase">{order.paymentMethod}</strong>
                </p>
                <p className="flex justify-between items-center gap-2 min-w-0">
                  <span>Payment Status:</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      order.payment
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {order.payment ? "Paid ✓" : "Pending"}
                  </span>
                </p>
                <p className="flex justify-between items-center pt-1 border-t border-gray-200/60 gap-2 min-w-0">
                  <span>Order Date:</span>
                  <strong className="text-gray-900 font-bold">{order.date ? new Date(order.date).toLocaleDateString() : 'Recent'}</strong>
                </p>
              </div>

              {/* 4. Order Total Amount */}
              <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-center gap-2 p-3 sm:p-0 bg-gray-50 sm:bg-transparent rounded-2xl min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Total Price</span>
                <p className="text-lg sm:text-2xl font-black text-gray-900 mt-0.5 break-all text-right md:text-left">
                  {currency}{typeof order.amount === 'number' ? order.amount.toFixed(2) : order.amount}
                </p>
              </div>

              {/* 5. Order Fulfillment Status Selector */}
              <div className="space-y-1.5 w-full min-w-0">
                <label className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 block">Fulfillment Stage</label>
                <select
                  onChange={(event) => statusHandler(event, order._id)}
                  value={order.status}
                  className={`w-full p-2.5 sm:p-3 rounded-2xl border text-xs font-bold uppercase tracking-wider cursor-pointer outline-none transition ${
                    order.status === "Delivered"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : order.status === "Shipped" || order.status === "Out for delivery"
                      ? "border-blue-300 bg-blue-50 text-blue-800"
                      : "border-gray-300 bg-white text-gray-900 focus:border-gray-900"
                  }`}
                >
                  <option value="OrderPlaced">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;