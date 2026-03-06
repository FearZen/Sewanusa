"use client"
import * as React from "react"
import { motion } from "framer-motion"
import { Users, Fuel, Gauge, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { db, Car as CarType } from "@/lib/db"

export default function FeaturedCars() {
    const [cars, setCars] = React.useState<CarType[]>([])

    React.useEffect(() => {
        const loadCars = async () => {
            const allCars = await db.getCars()
            setCars(allCars.slice(0, 3)) // Show top 3
        }
        loadCars()
    }, [])
    return (
        <section id="rental" className="py-24 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                    <div className="space-y-4">
                        <span className="text-primary font-black uppercase tracking-widest text-[10px] mb-2 block">Penawaran Terbaik</span>
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">Koleksi <span className="text-primary">Terpopuler</span></h2>
                        <p className="text-slate-600 font-bold max-w-xl leading-relaxed">
                            Pilihan mobil terbaik kami yang siap menemani perjalanan bisnis atau liburan Anda di seluruh Nusantara.
                        </p>
                    </div>
                    <Link
                        href="/cars"
                        className="group flex items-center gap-2 font-black text-primary hover:text-primary/80 transition-colors uppercase tracking-widest text-xs"
                    >
                        Lihat Semua Koleksi
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {cars.map((car, index) => (
                        <motion.div
                            key={car.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8 }}
                            className="group bg-white rounded-[40px] overflow-hidden border border-amber-100 hover:shadow-2xl hover:shadow-primary/10 transition-all shadow-xl shadow-amber-500/5"
                        >
                            {/* Image Container */}
                            <div className="relative h-72 overflow-hidden">
                                <div className="absolute top-6 right-6 z-10 bg-white/95 backdrop-blur px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl text-slate-900 border border-slate-100">
                                    {car.type}
                                </div>
                                <img
                                    src={car.image}
                                    alt={car.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-8 space-y-8">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tighter uppercase">{car.name}</h3>
                                        <p className="text-slate-500 font-black uppercase tracking-widest text-[10px] mt-2 block opacity-70 border-l-2 border-primary pl-3">{car.brand}</p>
                                    </div>
                                </div>

                                {/* Specs */}
                                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Gauge className="w-4 h-4 text-primary" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{car.transmission === "Automatic" ? "Otomatis" : car.transmission}</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Users className="w-4 h-4 text-primary" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{car.seats} Kursi</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Fuel className="w-4 h-4 text-primary" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{car.fuel === "Petrol" ? "Bensin" : car.fuel}</span>
                                    </div>
                                </div>

                                {/* Pricing & CTA */}
                                <div className="flex items-center justify-between pt-4">
                                    <div>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-[10px] font-black text-primary uppercase mr-0.5 tracking-widest">Rp</span>
                                            <span className="text-3xl font-black text-primary tracking-tighter">{(car.price / 1000).toLocaleString('id-ID')}rb</span>
                                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block ml-1">/hari</span>
                                        </div>
                                    </div>
                                    <Link
                                        href={`/cars/${car.id}`}
                                        className="bg-primary text-white hover:bg-primary/90 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-95 whitespace-nowrap"
                                    >
                                        Lihat Detail
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
