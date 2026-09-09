import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import Title from "../components/Title";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([])
  const [loading, setLoading] = useState(true)

  const loadOrderData = async () => {
    try {
      if (!token) {
        setLoading(false)
        return null
      }
      setLoading(true)

      const response = await axios.post(backendUrl + '/api/order/userorders', {}, { headers: { token } })
      if (response.data.success) {
        let allOrdersItem = []
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })
        })
        setOrderData(allOrdersItem.reverse())
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  // Color-coded status badge helper
  const getStatusStyle = (status = '') => {
    const s = status.toLowerCase();
    if (s.includes('delivered')) {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (s.includes('shipped') || s.includes('out for delivery')) {
      return 'bg-blue-50 text-blue-700 border-blue-200';
    }
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <div className="pt-6 sm:pt-10 border-t border-gray-200/80 animate-fade-in text-gray-900 pb-16">
      
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title text1={"MY"} text2={"ORDERS"} />
        <button
          onClick={loadOrderData}
          className="self-start sm:self-auto px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition cursor-pointer"
        >
          Refresh Orders
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white border border-gray-200/80 rounded-3xl p-5 sm:p-6 space-y-3 animate-pulse">
              <div className="h-4 bg-gray-100 rounded-md w-1/3" />
              <div className="h-4 bg-gray-100 rounded-md w-2/3" />
            </div>
          ))}
        </div>
      ) : orderData.length > 0 ? (
        <div className="space-y-4">
          {orderData.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200/80 rounded-3xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Product Info Block */}
              <div className="flex items-start gap-4 sm:gap-5 text-sm flex-1 min-w-0">
                <img 
                  className="w-16 h-16 sm:w-20 sm:h-20 aspect-square object-cover rounded-2xl border border-gray-100 bg-slate-50 shrink-0" 
                  src={item.image?.[0]} 
                  alt={item.name} 
                />
                <div className="min-w-0 space-y-1.5 flex-1">
                  <p className="text-sm sm:text-base font-bold text-gray-900 line-clamp-1">
                    {item.name}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 font-medium">
                    <span className="font-extrabold text-gray-900 text-sm">
                      {currency}{typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                    </span>
                    <span>• Qty: {item.quantity}</span>
                    <span className="px-2 py-0.5 rounded-md border border-gray-200 bg-gray-50 text-gray-700 font-bold">
                      Size: {item.size}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 pt-1 text-xs text-gray-500 font-medium">
                    <p className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4v4m0 0V7m0 4h.01M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Date: <span className="font-semibold text-gray-700">{new Date(item.date).toDateString()}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      Payment: <span className="font-semibold text-gray-700 uppercase">{item.paymentMethod}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Status & Track Order Actions */}
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 border-gray-100 pt-3 md:pt-0 shrink-0">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${getStatusStyle(item.status)}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  <span>{item.status || 'Order Placed'}</span>
                </div>

                <button 
                  onClick={loadOrderData} 
                  className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold tracking-wide shadow-sm hover:shadow transition cursor-pointer"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-white border border-gray-200/80 rounded-3xl p-8 max-w-lg mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-lg text-gray-900">No orders placed yet</h3>
            <p className="text-gray-500 text-xs max-w-xs mx-auto">
              Once you purchase items from our luxury collection, you can track their status and delivery timeline here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
