"use client"

import * as React from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { db, Car } from "@/lib/db"
import { motion } from "framer-motion"
import { Star, ShieldCheck, Crown, Sparkles, ArrowRight, Gem } from "lucide-react"
import Link from "next/link"

export default function LuxuryPage() {
    const [luxuryCars, setLuxuryCars] = React.useState<Car[]>([])

    React.useEffect(() => {
        const load = async () => {
            const data = await db.getCars()
            setLuxuryCars(data.filter((car: Car) => car.isLuxury || car.type === "Sport" || car.price >= 2500000))
        }
        load()
    }, [])

    return (
        <div className="min-h-screen flex flex-col pt-20 bg-white">
            <Navbar />

            <main className="flex-grow">
                {/* Luxury Hero */}
                <section className="bg-violet-50 py-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-violet-100 opacity-20 -skew-x-12 translate-x-20" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-200/50 text-violet-700 text-[10px] font-black tracking-[0.2em] uppercase border border-violet-200">
                                <Crown className="w-3 h-3" />
                                Exclusive Collection
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] uppercase tracking-tighter">
                                Kemewahan Tanpa <br />
                                <span className="text-violet-600">Kompromi</span>
                            </h1>
                            <p className="max-w-2xl mx-auto text-slate-600 font-bold text-lg leading-relaxed">
                                Nikmati pengalaman berkendara paling prestisius dengan armada eksklusif kami yang dikurasi khusus untuk Anda yang mengutamakan kelas dan kenyamanan.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Exclusive Grid */}
                <section className="py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {luxuryCars.map((car, index) => (
                                <motion.div
                                    key={car.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group relative"
                                >
                                    <div className="bg-white rounded-[40px] overflow-hidden border border-violet-100 shadow-xl shadow-violet-500/5 hover:shadow-violet-500/10 transition-all hover:-translate-y-2">
                                        <div className="relative h-64 overflow-hidden">
                                            <div className="absolute top-6 left-6 z-10 bg-violet-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                                                Rare Find
                                            </div>
                                            <img src={car.image} alt={car.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
                                        </div>
                                        <div className="p-8">
                                            <div className="flex justify-between items-start mb-6">
                                                <div>
                                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">{car.name}</h3>
                                                    <p className="text-[10px] text-violet-500 font-black uppercase tracking-widest mt-1">{car.brand} Performance</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-[10px] font-black text-violet-600 uppercase tracking-widest">Rp</span>
                                                    <span className="text-2xl font-black text-slate-900">{(car.price / 1000).toLocaleString('id-ID')}rb</span>
                                                    <span className="text-[10px] text-slate-400 font-black uppercase ml-1">/ hari</span>
                                                </div>
                                                <Link
                                                    href={`/cars/${car.id}`}
                                                    className="bg-violet-600 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-violet-500/20 hover:bg-violet-700 transition-all active:scale-95"
                                                >
                                                    Detail
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* VIP Services */}
                <section className="py-24 bg-amber-50 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <span className="text-amber-600 font-black uppercase tracking-widest text-[10px]">The Luxury Experience</span>
                                    <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight">
                                        Layanan <span className="text-amber-600">Concierge Pribadi</span>
                                    </h2>
                                    <p className="text-slate-600 font-bold text-lg leading-relaxed">
                                        Lebih dari sekadar sewa mobil. Kami menghadirkan standar layanan bintang lima untuk setiap perjalanan Anda.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <VIPFeature icon={<ShieldCheck />} title="Proteksi Total" desc="Asuransi komprehensif tanpa biaya tambahan." />
                                    <VIPFeature icon={<Sparkles />} title="Chauffeur VIP" desc="Pengemudi profesional terlatih dan multibahasa." />
                                    <VIPFeature icon={<Gem />} title="Airport Lounge" desc="Akses eksklusif ke lounge bandara terpilih." />
                                    <VIPFeature icon={<Gem />} title="Antar Jemput" desc="Layanan pengantaran mobil ke depan pintu Anda." />
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-square bg-white rounded-[60px] border border-amber-100 shadow-2xl overflow-hidden p-4">
                                    <div className="w-full h-full rounded-[40px] bg-amber-100/50 flex flex-col items-center justify-center p-12 text-center space-y-6">
                                        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-amber-500 shadow-xl shadow-amber-500/10">
                                            <Gem className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Daftar Member VIP</h3>
                                        <p className="text-slate-600 font-bold">Dapatkan keuntungan eksklusif dan prioritas pemesanan armada terbatas.</p>
                                        <button className="bg-slate-900 text-white px-8 py-4 rounded-3xl text-xs font-black uppercase tracking-widest shadow-2xl hover:bg-slate-800 transition-all active:scale-95">
                                            Daftar Sekarang
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

function VIPFeature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
                {React.cloneElement(icon as React.ReactElement<any>, { className: "w-5 h-5" })}
            </div>
            <h4 className="text-base font-black text-slate-900 uppercase tracking-tight">{title}</h4>
            <p className="text-xs text-slate-500 font-bold leading-relaxed">{desc}</p>
        </div>
    )
}
