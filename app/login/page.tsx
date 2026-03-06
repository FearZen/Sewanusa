"use client"

import * as React from "react"
import { Mail, Lock, ArrowRight, Github, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"
import { db } from "@/lib/db"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Mock Login Logic
        const users = await db.getUsers()
        const user = users.find((u: any) => u.email === email)

        if (user) {
            // Save current user to local storage for persistent session
            localStorage.setItem("sn_current_user", JSON.stringify(user))

            if (user.role === "admin") {
                router.push("/admin/dashboard")
            } else {
                router.push("/dashboard")
            }
        } else {
            alert("Email atau password salah")
        }
        setIsLoading(false)
    }

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-5xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px] border border-slate-100"
            >
                {/* Left Side: Form */}
                <div className="flex-1 p-8 md:p-16 flex flex-col justify-center bg-sky-50">
                    <div className="mb-12">
                        <Link href="/" className="flex items-center gap-2 mb-8 group">
                            <Image
                                src="/logo.png"
                                alt="SewaNusa Logo"
                                width={140}
                                height={40}
                                className="h-8 w-auto object-contain"
                            />
                        </Link>
                        <h1 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-2">Selamat Datang</h1>
                        <p className="text-slate-600 font-bold">Masuk ke akun Anda untuk melanjutkan pemesanan</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="nama@email.com"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-100 focus:border-primary outline-none font-bold transition-all placeholder:text-slate-300 text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Kata Sandi</label>
                                <button type="button" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Lupa Sandi?</button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-100 focus:border-primary outline-none font-bold transition-all placeholder:text-slate-300 text-slate-900"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading ? "Memproses..." : "Masuk Sekarang"}
                            {!isLoading && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-slate-200 text-center">
                        <p className="text-sm font-bold text-slate-600">
                            Belum punya akun? {" "}
                            <Link href="/signup" className="text-primary hover:underline font-black">Daftar Sekarang</Link>
                        </p>
                    </div>
                </div>

                {/* Right Side: Image/Branding */}
                <div className="hidden md:flex flex-1 bg-slate-100 relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                    <div className="absolute bottom-12 left-12 right-12 z-10">
                        <div className="inline-block px-4 py-2 rounded-full bg-primary/20 backdrop-blur-md text-primary text-[10px] font-black tracking-widest uppercase mb-4 border border-primary/20">
                            Premium Experience
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight mb-4">
                            Jelajahi Dunia dengan <span className="text-primary">Gaya</span>
                        </h2>
                        <p className="text-slate-700 font-medium">
                            Koleksi terbaik untuk setiap momen perjalanan Anda.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
