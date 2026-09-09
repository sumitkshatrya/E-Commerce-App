import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../constants/adminConstants'

const StatCard = ({ label, value, accent, icon }) => (
  <div className={`rounded-3xl p-5 border shadow-sm transition duration-200 ${accent}`}>
    <div className="flex items-center justify-between">
      <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-70">{label}</p>
      {icon}
    </div>
    <p className="text-3xl font-black mt-2 tracking-tight">{value}</p>
  </div>
)

const SupportAnalytics = ({ token }) => {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadDashboard = async () => {
    if (!token) return;
    setLoading(true);

    try {
      const response = await axios.post(`${backendUrl}/api/support/admin/dashboard`, {}, { headers: { token } })
      if (response.data.success) {
        setDashboard(response.data)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [token])

  if (loading || !dashboard) {
    return (
      <div className="space-y-6 animate-pulse p-4 text-gray-400">
        <div className="h-8 bg-gray-200 rounded-md w-1/3" />
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-24 bg-gray-200 rounded-3xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12 text-gray-900">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200/80 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Support Operations Intelligence</h1>
          <p className="text-xs text-gray-500 mt-1">AI interactions, ticket velocity, customer satisfaction, and system health.</p>
        </div>
        <button
          onClick={loadDashboard}
          className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-sm"
        >
          Refresh Analytics
        </button>
      </div>

      {/* Top Highlight Metric Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Open Tickets"
          value={dashboard.summary.openTickets}
          accent="bg-white border-gray-200 text-gray-900"
          icon={<span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />}
        />
        <StatCard
          label="Pending Tickets"
          value={dashboard.summary.pendingTickets}
          accent="bg-amber-50/70 border-amber-200/80 text-amber-900"
          icon={<span className="w-2.5 h-2.5 rounded-full bg-amber-500" />}
        />
        <StatCard
          label="Resolved Tickets"
          value={dashboard.summary.resolvedTickets}
          accent="bg-emerald-50/70 border-emerald-200/80 text-emerald-900"
          icon={<span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />}
        />
        <StatCard
          label="Customer Satisfaction"
          value={`${dashboard.summary.customerSatisfaction} / 5`}
          accent="bg-sky-50/70 border-sky-200/80 text-sky-900"
          icon={<span className="text-xs font-bold text-sky-600">★ CSAT</span>}
        />
      </div>

      {/* Analytics Distribution Section */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_0.9fr] gap-6">
        {/* Top Customer Issues */}
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">Top Customer Escalation Drivers</h2>
          <div className="space-y-4 pt-1">
            {dashboard.topIssues?.length > 0 ? (
              dashboard.topIssues.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                    <span>{item.name}</span>
                    <span className="text-gray-500">{item.count} tickets</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gray-900 transition-all duration-500"
                      style={{ width: `${Math.max(12, item.count * 14)}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500">No ticket data recorded yet.</p>
            )}
          </div>
        </div>

        {/* Conversation Intents */}
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">AI Conversation Intents</h2>
          <div className="space-y-2.5 pt-1">
            {dashboard.topConversationIntents?.length > 0 ? (
              dashboard.topConversationIntents.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl bg-slate-50 border border-gray-200/80 p-3.5">
                  <p className="text-xs font-bold text-gray-800 capitalize">{item.name}</p>
                  <span className="text-xs font-extrabold text-gray-900 bg-white border border-gray-200 px-2.5 py-0.5 rounded-full shadow-sm">
                    {item.count} sessions
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500">No conversation data recorded yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Operational Snapshot & AI Conversations Log */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">Operational Health</h2>
          <div className="space-y-3.5 text-xs text-gray-600 pt-1">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-gray-100">
              <span className="font-medium text-gray-600">Total AI Sessions</span>
              <strong className="text-gray-900 font-extrabold text-sm">{dashboard.summary.totalConversations}</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-gray-100">
              <span className="font-medium text-gray-600">Avg Resolution Time</span>
              <strong className="text-gray-900 font-extrabold text-sm">{dashboard.summary.averageResolutionTimeHours} hrs</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-gray-100">
              <span className="font-medium text-gray-600">Active User Traffic</span>
              <strong className="text-gray-900 font-extrabold text-sm">{dashboard.summary.userActivity}</strong>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-sm p-6 xl:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-gray-900">Recent AI Conversations Log</h2>
          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {dashboard.conversations?.length > 0 ? (
              dashboard.conversations.map((conversation) => (
                <div key={conversation._id} className="rounded-2xl bg-slate-50 border border-gray-200/80 p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-bold text-gray-900 capitalize">{conversation.lastIntent || 'General Inquiry'}</p>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded-md">
                      {conversation.locale || 'en-US'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    "{conversation.messages?.[0]?.content || 'No messages captured.'}"
                  </p>
                  <p className="text-[10px] font-semibold text-gray-400 pt-1">{conversation.messages?.length || 0} transcript messages</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500">No conversations recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SupportAnalytics
