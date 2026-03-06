"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react"
import Image from "next/image"
import { db } from "@/lib/db"

export default function SignupPage() {
    const router = useRouter()
    const [name, setName] = React.useState("")
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const newUser: any = {
                id: Math.random().toString(36).substring(2, 11),
                name,
                email,
                role: "user" as const,
                avatar: `https://i.pravatar.cc/150?u=${email}`
            }
            await db.addUser(newUser)
            localStorage.setItem("sn_current_user", JSON.stringify(newUser))
            router.push("/dashboard")
        } catch (error) {
            alert("Gagal daftar. Silakan coba lagi.")
        }
        setIsLoading(false)
    }

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-5xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row-reverse min-h-[600px] border border-slate-100"
            >
                {/* Right Side: Form */}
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
                        <h1 className="text-3xl font-black uppercase tracking-tight mb-2 text-slate-900">Daftar Akun</h1>
                        <p className="text-slate-600 font-bold">Bergabunglah dengan komunitas member eksklusif kami</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSignup}>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1">Nama Lengkap</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    placeholder="Nama Lengkap Anda"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-100 focus:border-primary outline-none font-bold transition-all placeholder:text-slate-300 text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="nama@email.com"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-100 focus:border-primary outline-none font-bold transition-all placeholder:text-slate-300 text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1">Kata Sandi</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="Min. 8 Karakter"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-100 focus:border-primary outline-none font-bold transition-all placeholder:text-slate-300 text-slate-900"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {isLoading ? "Memproses..." : "Buat Akun Sekarang"}
                            {!isLoading && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-slate-200 text-center">
                        <p className="text-sm font-bold text-slate-600">
                            Sudah punya akun? {" "}
                            <Link href="/login" className="text-primary hover:underline font-black">Masuk Sekarang</Link>
                        </p>
                    </div>
                </div>

                <div className="hidden md:flex flex-1 bg-slate-50 relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=1200"
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                    <div className="absolute bottom-12 left-12 right-12 z-10">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md text-primary text-[10px] font-black tracking-widest uppercase mb-4">
                            Join the Fleet
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight mb-4">
                            Nikmati Benefit <span className="text-primary">Eksklusif</span> Member
                        </h2>
                        <ul className="space-y-4 text-slate-700 font-bold text-sm">
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-primary" />
                                Diskon hingga 20% bagi member baru
                            </li>
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-primary" />
                                Akses Prioritas untuk Armada Terbaru
                            </li>
                        </ul>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
