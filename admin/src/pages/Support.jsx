import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../constants/adminConstants'

const statusOptions = ['open', 'pending', 'resolved', 'closed']
const priorityOptions = ['low', 'medium', 'high', 'urgent']

const Support = ({ token }) => {
  const [tickets, setTickets] = useState([])
  const [selectedTicketId, setSelectedTicketId] = useState('')
  const [replyMessage, setReplyMessage] = useState('')
  const [searchTicket, setSearchTicket] = useState('')
  const [loading, setLoading] = useState(true)

  const loadTickets = async () => {
    if (!token) return;
    setLoading(true);

    try {
      const response = await axios.post(`${backendUrl}/api/support/admin/tickets`, {}, { headers: { token } })
      if (response.data.success) {
        setTickets(response.data.tickets)
        if (!selectedTicketId && response.data.tickets[0]) {
          setSelectedTicketId(response.data.tickets[0].ticketId)
        }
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
    const id = setTimeout(() => {
      loadTickets();
    }, 0);

    return () => clearTimeout(id);
  }, [token]);

  const selectedTicket = tickets.find((ticket) => ticket.ticketId === selectedTicketId) || tickets[0]

  const updateTicket = async (ticketId, payload) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/support/admin/ticket/update`,
        { ticketId, ...payload },
        { headers: { token } }
      )

      if (response.data.success) {
        toast.success("Ticket updated")
        await loadTickets()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const sendReply = async (event) => {
    event.preventDefault()

    if (!selectedTicket || !replyMessage.trim()) {
      return
    }

    await updateTicket(selectedTicket.ticketId, { message: replyMessage })
    setReplyMessage('')
  }

  const filteredTickets = tickets.filter((t) =>
    t.ticketId.toLowerCase().includes(searchTicket.toLowerCase()) ||
    t.subject.toLowerCase().includes(searchTicket.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTicket.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-gray-900">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200/80 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Support Operations Inbox</h1>
          <p className="text-xs text-gray-500 mt-1">Review AI escalations, inspect customer history, and issue responses.</p>
        </div>
        <button
          onClick={loadTickets}
          className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-sm"
        >
          Refresh Conversations
        </button>
      </div>

      {/* Main Dual Workspace Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-6">
        {/* Left Column: Tickets Sidebar List */}
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden flex flex-col max-h-[80vh]">
          <div className="p-4 border-b border-gray-100 space-y-3">
            <h2 className="font-bold text-sm text-gray-900">Open Conversations ({tickets.length})</h2>
            <div className="relative">
              <input
                type="text"
                value={searchTicket}
                onChange={(e) => setSearchTicket(e.target.value)}
                placeholder="Search ticket ID or email..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 bg-gray-50/50 text-xs text-gray-900 focus:bg-white focus:border-gray-900 outline-none"
              />
              <svg className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="overflow-y-auto flex-1 divide-y divide-gray-100">
            {loading ? (
              <div className="p-6 text-center text-xs text-gray-400">Loading support tickets...</div>
            ) : filteredTickets.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-500">No support tickets found.</div>
            ) : (
              filteredTickets.map((ticket) => (
                <button
                  key={ticket.ticketId}
                  onClick={() => setSelectedTicketId(ticket.ticketId)}
                  className={`w-full text-left p-4 transition-all duration-200 cursor-pointer ${
                    selectedTicket?.ticketId === ticket.ticketId
                      ? 'bg-gray-900 text-white shadow-md'
                      : 'hover:bg-gray-50 text-gray-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-extrabold text-xs tracking-wide">{ticket.ticketId}</p>
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      selectedTicket?.ticketId === ticket.ticketId
                        ? 'bg-white/20 text-white'
                        : ticket.priority === 'urgent' || ticket.priority === 'high'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold line-clamp-1">{ticket.subject}</p>
                  <p className={`mt-0.5 text-[11px] ${selectedTicket?.ticketId === ticket.ticketId ? 'text-gray-300' : 'text-gray-500'}`}>
                    {ticket.email}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider opacity-80">
                    <span>{ticket.issueCategory}</span>
                    <span className="capitalize">{ticket.status}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Ticket Workspace Detail */}
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm min-h-[75vh] flex flex-col overflow-hidden">
          {selectedTicket ? (
            <div className="h-full flex flex-col divide-y divide-gray-100">
              {/* Header Inspector */}
              <div className="p-6 bg-slate-50/40 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-extrabold text-gray-900">{selectedTicket.subject}</h2>
                    <span className="px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold text-gray-700 shadow-sm">
                      {selectedTicket.ticketId}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-500">Customer: {selectedTicket.email}</p>
                  {selectedTicket.aiSummary && (
                    <p className="text-xs text-slate-600 bg-white p-3 rounded-2xl border border-gray-200/80 max-w-3xl leading-relaxed mt-2">
                      🤖 <strong>AI Context Summary:</strong> {selectedTicket.aiSummary}
                    </p>
                  )}
                </div>

                {/* Status & Assignment Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full lg:w-auto">
                  <select
                    value={selectedTicket.status}
                    onChange={(event) => updateTicket(selectedTicket.ticketId, { status: event.target.value })}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-900 cursor-pointer outline-none"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>Status: {status}</option>
                    ))}
                  </select>
                  <select
                    value={selectedTicket.priority}
                    onChange={(event) => updateTicket(selectedTicket.ticketId, { priority: event.target.value })}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-900 cursor-pointer outline-none"
                  >
                    {priorityOptions.map((priority) => (
                      <option key={priority} value={priority}>Priority: {priority}</option>
                    ))}
                  </select>
                  <input
                    value={selectedTicket.assignedTo || ''}
                    onChange={(event) =>
                      setTickets((current) =>
                        current.map((ticket) =>
                          ticket.ticketId === selectedTicket.ticketId ? { ...ticket, assignedTo: event.target.value } : ticket
                        )
                      )
                    }
                    onBlur={(event) => updateTicket(selectedTicket.ticketId, { assignedTo: event.target.value })}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-900 outline-none"
                    placeholder="Assign owner..."
                  />
                </div>
              </div>

              {/* Chat & Admin Notes Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] flex-1 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
                {/* Chat History & Reply */}
                <div className="p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-4">Conversation Transcript</h3>
                    <div className="space-y-3 max-h-[42vh] overflow-y-auto pr-2">
                      {selectedTicket.chatHistory?.length > 0 ? (
                        selectedTicket.chatHistory.map((entry, index) => (
                          <div
                            key={`${entry.timestamp}-${index}`}
                            className={`rounded-2xl p-4 border text-xs leading-relaxed ${
                              entry.role === 'assistant'
                                ? 'bg-slate-900 text-white border-slate-900 ml-4'
                                : 'bg-slate-50 text-gray-800 border-gray-200 mr-4'
                            }`}
                          >
                            <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-60 mb-1">{entry.role}</p>
                            <p className="whitespace-pre-wrap font-medium">{entry.content}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-gray-500">No transcript captured.</p>
                      )}
                    </div>
                  </div>

                  {/* Reply Form */}
                  <form onSubmit={sendReply} className="space-y-3 pt-4 border-t border-gray-100">
                    <textarea
                      value={replyMessage}
                      onChange={(event) => setReplyMessage(event.target.value)}
                      rows={3}
                      className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-xs text-gray-900 outline-none focus:bg-white focus:border-gray-900 transition"
                      placeholder="Write an official response to the customer..."
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-sm cursor-pointer"
                    >
                      Send Official Reply
                    </button>
                  </form>
                </div>

                {/* Metadata & Admin Notes Sidebar */}
                <div className="p-6 space-y-6 bg-slate-50/20">
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Device & Environment</h3>
                    <div className="space-y-2 text-xs text-gray-700">
                      <div className="p-3 rounded-2xl bg-white border border-gray-200/80">
                        <p className="text-[10px] font-bold uppercase text-gray-400">Category</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{selectedTicket.issueCategory}</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white border border-gray-200/80">
                        <p className="text-[10px] font-bold uppercase text-gray-400">System Specs</p>
                        <p className="font-semibold text-gray-900 mt-0.5">
                          {selectedTicket.browser || 'Unknown'} • {selectedTicket.device || 'Desktop'} • {selectedTicket.operatingSystem || 'Windows'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2">Resolution Notes</h3>
                    <textarea
                      defaultValue={selectedTicket.resolutionNotes || ''}
                      onBlur={(event) => updateTicket(selectedTicket.ticketId, { resolutionNotes: event.target.value })}
                      rows={5}
                      className="w-full rounded-2xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-gray-900 transition"
                      placeholder="Add internal resolution notes or next steps..."
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-gray-500">Select a ticket to inspect context and reply.</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Support
