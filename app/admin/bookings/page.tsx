"use client"

import * as React from "react"
import { Search, Filter, CheckCircle, XCircle, Clock, MoreHorizontal } from "lucide-react"
import { db, Booking } from "@/lib/db"

export default function AdminBookingsPage() {
    const [bookings, setBookings] = React.useState<Booking[]>([])
    const [searchQuery, setSearchQuery] = React.useState("")

    const loadBookings = async () => {
        const data = await db.getBookings()
        setBookings(data)
    }

    React.useEffect(() => { loadBookings() }, [])

    const updateStatus = async (id: string, status: Booking["status"]) => {
        await db.updateBookingStatus(id, status)
        loadBookings()
    }

    const filtered = bookings.filter(b =>
        b.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.carName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.id.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by ID or Email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary shadow-sm transition-all"
                    />
                </div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Booking ID</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Customer / Car</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Rental Period</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filtered.map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-black text-slate-900">{booking.id}</p>
                                        <p className="text-[9px] font-bold text-slate-400 mt-0.5">{new Date(booking.createdAt).toLocaleDateString()}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-black text-slate-900 leading-tight uppercase tracking-tight">{booking.carName}</p>
                                        <p className="text-[10px] font-bold text-slate-500 mt-1">{booking.userEmail}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                                            <span>{booking.startDate}</span>
                                            <span className="text-slate-300">→</span>
                                            <span>{booking.endDate}</span>
                                        </div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-primary mt-1">Rp {(booking.totalPrice / 1000).toLocaleString('id-ID')}rb Total</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-600' :
                                                booking.status === 'Pending' ? 'bg-amber-100 text-amber-600' :
                                                    booking.status === 'Cancelled' ? 'bg-rose-100 text-rose-600' :
                                                        'bg-slate-100 text-slate-500'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {booking.status === 'Pending' && (
                                                <>
                                                    <button
                                                        onClick={() => updateStatus(booking.id, 'Confirmed')}
                                                        className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all"
                                                        title="Confirm"
                                                    >
                                                        <CheckCircle size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => updateStatus(booking.id, 'Cancelled')}
                                                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                                        title="Cancel"
                                                    >
                                                        <XCircle size={18} />
                                                    </button>
                                                </>
                                            )}
                                            {booking.status === 'Confirmed' && (
                                                <button
                                                    onClick={() => updateStatus(booking.id, 'Completed')}
                                                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                                                    title="Mark Complete"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
