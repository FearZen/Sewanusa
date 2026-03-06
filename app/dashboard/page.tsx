"use client"

import * as React from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import {
    Car, Calendar, MapPin, Clock,
    Settings, User, CreditCard, LogOut,
    ChevronRight, CheckCircle2, AlertCircle
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { db, Booking } from "@/lib/db"

export default function DashboardPage() {
    const router = useRouter()
    const [user, setUser] = React.useState<any>(null)
    const [bookings, setBookings] = React.useState<Booking[]>([])

    React.useEffect(() => {
        const savedUser = localStorage.getItem("sn_current_user")
        if (!savedUser) {
            router.push("/login")
            return
        }
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)

        const loadData = async () => {
            const allBookings = await db.getBookings()
            setBookings(allBookings.filter((b: Booking) => b.userEmail === parsedUser.email))
        }
        loadData()
    }, [router])

    const handleLogout = () => {
        localStorage.removeItem("sn_current_user")
        router.push("/login")
    }

    if (!user) return null

    return (
        <div className="min-h-screen flex flex-col pt-20">
            <Navbar />

            <main className="flex-grow bg-slate-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="w-full lg:w-72 space-y-4">
                            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-500/5 flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center text-primary font-black border border-primary/20">
                                    {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold">{user.name}</h3>
                                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{user.role} Member</p>
                                </div>
                            </div>

                            <div className="bg-white p-4 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-500/5 space-y-1">
                                <SidebarLink icon={<Car />} label="Pemesanan Saya" active />
                                <SidebarLink icon={<User />} label="Info Profil" />
                                <SidebarLink icon={<CreditCard />} label="Metode Pembayaran" />
                                <SidebarLink icon={<Settings />} label="Pengaturan" />
                                <div className="pt-4 mt-4 border-t border-slate-100">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all text-red-500 hover:bg-red-50"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        Keluar
                                    </button>
                                </div>
                            </div>
                        </aside>

                        {/* Dashboard Content */}
                        <div className="flex-1 space-y-8">
                            <div className="flex justify-between items-end">
                                <div>
                                    <h1 className="text-3xl font-black mb-2 uppercase tracking-tighter text-slate-900">Pemesanan Saya</h1>
                                    <p className="text-slate-600 font-black text-xs uppercase tracking-widest">Kelola dan pantau reservasi mobil Anda</p>
                                </div>
                                <Link href="/cars" className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all uppercase tracking-widest text-xs">
                                    Pemesanan Baru
                                </Link>
                            </div>

                            {/* Bookings List */}
                            <div className="space-y-6">
                                {bookings.length === 0 ? (
                                    <div className="bg-white border border-dashed border-slate-200 rounded-[32px] p-20 text-center">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-300">
                                            <Car size={32} />
                                        </div>
                                        <h3 className="text-lg font-black text-slate-900 mb-2">Belum ada pemesanan</h3>
                                        <p className="text-slate-500 text-sm font-bold mb-8">Anda belum memiliki riwayat sewa mobil.</p>
                                        <Link href="/cars" className="inline-block bg-primary text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20">Cari Mobil Sekarang</Link>
                                    </div>
                                ) : (
                                    bookings.map((booking) => (
                                        <motion.div
                                            key={booking.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-white border border-slate-100 rounded-[32px] p-6 flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group"
                                        >
                                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">ID: {booking.id}</span>
                                                    <h3 className="text-lg font-black">{booking.carName}</h3>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                        <MapPin className="w-3 h-3 text-primary" />
                                                        {booking.pickupLocation}
                                                    </div>
                                                </div>

                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Durasi</span>
                                                    <div className="flex items-center gap-2 text-xs font-bold">
                                                        <Calendar className="w-3 h-3 text-primary" />
                                                        {booking.startDate} - {booking.endDate}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                        <Clock className="w-3 h-3 text-primary" />
                                                        Ambil pada pukul 09:00 WIB
                                                    </div>
                                                </div>

                                                <div className="flex flex-row md:flex-col justify-between items-end md:items-start lg:items-end gap-2 w-full">
                                                    <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 ${booking.status === 'Confirmed' ? 'bg-green-50 text-green-600 border border-green-100' :
                                                        booking.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                            'bg-slate-50 text-slate-400 border border-slate-100'
                                                        }`}>
                                                        {booking.status === 'Confirmed' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                                                        {booking.status}
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="flex items-baseline justify-end gap-1">
                                                            <span className="text-[10px] font-black text-primary uppercase">Rp</span>
                                                            <span className="text-xl font-black text-primary">{(booking.totalPrice / 1000).toLocaleString('id-ID')}rb</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Total Harga</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="hidden lg:block">
                                                <button className="p-3 rounded-full bg-slate-50 text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-all border border-slate-100">
                                                    <ChevronRight className="w-6 h-6" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

function SidebarLink({ icon, label, active = false, className = "" }: { icon: React.ReactNode, label: string, active?: boolean, className?: string }) {
    return (
        <button className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${active
            ? "bg-primary text-white shadow-xl shadow-primary/20"
            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            } ${className}`}>
            {React.cloneElement(icon as React.ReactElement<any>, { className: "w-5 h-5" })}
            {label}
        </button>
    )
}
