"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
    LayoutDashboard,
    Car,
    CalendarCheck,
    Users,
    Settings,
    LogOut,
    ChevronLeft,
    Bell,
    Search
} from "lucide-react"
import { motion } from "framer-motion"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)

    const menuItems = [
        { name: "Overview", icon: <LayoutDashboard />, href: "/admin/dashboard" },
        { name: "Manage Cars", icon: <Car />, href: "/admin/cars" },
        { name: "Bookings", icon: <CalendarCheck />, href: "/admin/bookings" },
        { name: "Users", icon: <Users />, href: "/admin/users" },
    ]

    const handleLogout = () => {
        localStorage.removeItem("sn_current_user")
        router.push("/login")
    }

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className={`${isSidebarOpen ? 'w-72' : 'w-24'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed inset-y-0 z-50`}>
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                        <Car className="w-6 h-6" />
                    </div>
                    {isSidebarOpen && <span className="font-black text-xl uppercase tracking-tighter text-slate-900">Admin <span className="text-primary">Panel</span></span>}
                </div>

                <nav className="flex-grow px-4 space-y-2 py-4">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isActive
                                    ? "bg-primary text-white shadow-xl shadow-primary/20"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                                    }`}
                            >
                                <div className={`${isActive ? "text-white" : "text-primary"}`}>
                                    {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-[18px] h-[18px]" })}
                                </div>
                                {isSidebarOpen && <span>{item.name}</span>}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 transition-all"
                    >
                        <LogOut size={18} />
                        {isSidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-grow ${isSidebarOpen ? 'ml-72' : 'ml-24'} transition-all duration-300`}>
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
                        >
                            <ChevronLeft className={`transition-transform duration-300 ${!isSidebarOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <h2 className="text-lg font-black uppercase tracking-widest text-slate-900">
                            {menuItems.find(i => i.href === pathname)?.name || "Dashboard"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Quick search..."
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:border-primary transition-all"
                            />
                        </div>
                        <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-900">Admin</p>
                                <p className="text-[10px] font-bold text-slate-400">Main Administrator</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black">
                                A
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
