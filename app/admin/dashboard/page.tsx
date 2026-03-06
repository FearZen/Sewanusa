"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
    TrendingUp,
    ShoppingCart,
    Car as CarIcon,
    Users as UsersIcon,
    ArrowUpRight,
    ArrowDownRight,
    Clock
} from "lucide-react"
import { db, Booking, Car } from "@/lib/db"

export default function AdminDashboardPage() {
    const [stats, setStats] = React.useState({
        bookings: 0,
        revenue: 0,
        cars: 0,
        users: 0
    })
    const [recentBookings, setRecentBookings] = React.useState<Booking[]>([])

    React.useEffect(() => {
        const loadData = async () => {
            const bookings = await db.getBookings()
            const cars = await db.getCars()
            const users = await db.getUsers()

            setStats({
                bookings: bookings.length,
                revenue: bookings.reduce((acc: number, curr: Booking) => acc + curr.totalPrice, 0),
                cars: cars.length,
                users: users.length
            })
            setRecentBookings(bookings.sort((a: Booking, b: Booking) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5))
        }
        loadData()
    }, [])

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`Rp ${(stats.revenue / 1000).toLocaleString('id-ID')}rb`}
                    icon={<TrendingUp />}
                    trend="+12.5%"
                    trendUp={true}
                    color="bg-emerald-500"
                />
                <StatCard
                    title="Active Bookings"
                    value={stats.bookings.toString()}
                    icon={<ShoppingCart />}
                    trend="+4.2%"
                    trendUp={true}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Armada Tersedia"
                    value={stats.cars.toString()}
                    icon={<CarIcon />}
                    trend="-2"
                    trendUp={false}
                    color="bg-violet-500"
                />
                <StatCard
                    title="Total Pelanggan"
                    value={stats.users.toString()}
                    icon={<UsersIcon />}
                    trend="+86"
                    trendUp={true}
                    color="bg-amber-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Bookings Table */}
                <div className="lg:col-span-2 bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Recent Bookings</h3>
                        <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Order ID</th>
                                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Customer</th>
                                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Vehicle</th>
                                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentBookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-8 py-5 text-xs font-bold text-slate-900">{booking.id}</td>
                                        <td className="px-8 py-5 text-xs font-bold text-slate-600">{booking.userEmail}</td>
                                        <td className="px-8 py-5 text-xs font-bold text-slate-600">{booking.carName}</td>
                                        <td className="px-8 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-600' :
                                                booking.status === 'Pending' ? 'bg-amber-100 text-amber-600' :
                                                    'bg-slate-100 text-slate-500'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-xs font-black text-primary">Rp {(booking.totalPrice / 1000).toLocaleString('id-ID')}rb</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Notifications/Activities */}
                <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-8 space-y-8">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">System Activity</h3>
                    <div className="space-y-6">
                        <ActivityItem icon={<Clock />} time="2 mins ago" text="New user registered: ferna@example.com" />
                        <ActivityItem icon={<Clock />} time="15 mins ago" text="Booking BK-742 has been confirmed" />
                        <ActivityItem icon={<Clock />} time="1 hour ago" text="Car 'Toyota Camry' added to arsenal" />
                        <ActivityItem icon={<Clock />} time="3 hours ago" text="Monthly report generated" />
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon, trend, trendUp, color }: any) {
    return (
        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
            <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg shadow-current/20`}>
                    {React.cloneElement(icon, { className: "w-6 h-6" })}
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {trend}
                    <ArrowUpRight className={`w-3.5 h-3.5 ${!trendUp ? 'rotate-90' : ''}`} />
                </div>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{title}</p>
            <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors">{value}</h4>
        </div>
    )
}

function ActivityItem({ icon, time, text }: any) {
    return (
        <div className="flex gap-4">
            <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                {React.cloneElement(icon, { className: "w-3.5 h-3.5" })}
            </div>
            <div>
                <p className="text-xs font-bold text-slate-900 leading-tight mb-1">{text}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{time}</p>
            </div>
        </div>
    )
}
