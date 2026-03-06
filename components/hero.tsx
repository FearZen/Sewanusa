"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play, ShieldCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.03),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.03),transparent_50%)]">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100/40 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-amber-100/40 rounded-full blur-[80px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="flex-1 text-center lg:text-left space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 backdrop-blur-md text-primary text-[10px] font-black tracking-[0.2em] uppercase mb-8 border border-primary/20 shadow-xl shadow-primary/10">
                                Sewa Mobil Premium di Indonesia
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.05]">
                                Solusi Berkendara <span className="text-primary font-black">Nyaman</span> di Nusantara
                            </h1>
                            <p className="mt-6 text-lg font-medium text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                Nikmati kebebasan berkendara dengan koleksi mobil premium kami. Layanan cepat, andal, dan profesional untuk perjalanan Anda di seluruh Indonesia.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                        >
                            <Link
                                href="/cars"
                                className="group w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full font-black text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 active:scale-95 uppercase tracking-tight"
                            >
                                Sewa Sekarang
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <button className="group w-full sm:w-auto px-8 py-4 rounded-full font-black text-lg flex items-center justify-center gap-2 border-2 border-slate-200 bg-white hover:bg-slate-50 transition-all active:scale-95 uppercase tracking-tight shadow-sm text-slate-900">
                                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                                    <Play className="w-4 h-4 text-primary fill-primary" />
                                </div>
                                Cara Sewa
                            </button>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="flex flex-wrap justify-center lg:justify-start gap-8 pt-8 border-t border-border"
                        >
                            <div>
                                <span className="block text-3xl font-black text-slate-900">500+</span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Mobil Mewah</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-black text-slate-900">12k+</span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Penyewa Puas</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-black text-slate-900">15+</span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Kota Utama</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual Content - Placeholder Car Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10">
                            <div className="bg-white rounded-[40px] p-4 shadow-2xl border border-slate-100 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="aspect-[4/3] rounded-[32px] overflow-hidden bg-slate-50 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
                                        alt="Premium Car"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl">
                                            <p className="text-[8px] font-black uppercase tracking-widest text-primary mb-0.5">Starting From</p>
                                            <p className="text-sm font-black text-slate-900 tracking-tight">Rp 2.5jt<span className="text-[10px] text-slate-400 font-bold ml-1">/day</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-3xl shadow-2xl border border-slate-100 z-20 flex items-center gap-4"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Status</p>
                                    <p className="text-sm font-black text-slate-900 leading-none">Fully Insured</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

function Car(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
        </svg>
    )
}
