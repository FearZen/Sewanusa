"use client"

import * as React from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { db, Car } from "@/lib/db"
import { motion, AnimatePresence } from "framer-motion"
import { Filter, Search, ChevronDown, ListFilter, SlidersHorizontal } from "lucide-react"
import Link from "next/link"

export default function CarsPage() {
    const [cars, setCars] = React.useState<Car[]>([])
    const [filterType, setFilterType] = React.useState<string>("All")
    const [searchQuery, setSearchQuery] = React.useState("")
    const [maxPrice, setMaxPrice] = React.useState<number>(10000000)

    React.useEffect(() => {
        const load = async () => {
            const data = await db.getCars()
            setCars(data)
        }
        load()
    }, [])

    const filteredCars = cars.filter((car) => {
        const matchesType = filterType === "All" || car.type === filterType
        const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            car.brand.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesPrice = car.price <= maxPrice
        return matchesType && matchesSearch && matchesPrice
    })

    return (
        <div className="min-h-screen flex flex-col pt-20 bg-white">
            <Navbar />

            <main className="flex-grow py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header & Search */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                        <div>
                            <h1 className="text-4xl font-black uppercase tracking-tight text-slate-900 mb-2">Koleksi Armada</h1>
                            <p className="text-slate-600 font-black text-sm uppercase tracking-widest">Temukan kendaraan terbaik untuk perjalanan Anda di Nusantara</p>
                        </div>

                        <div className="relative w-full md:w-96 text-slate-950 font-black">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                            <input
                                type="text"
                                placeholder="Cari merk atau model mobil..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-slate-300 shadow-sm focus:outline-none focus:border-primary transition-all font-bold placeholder:text-slate-500 text-slate-950"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Filters */}
                        <aside className="w-full lg:w-80 space-y-6">
                            <div className="p-8 bg-blue-50/50 rounded-[32px] shadow-sm border border-blue-100">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Kategori Armada</h3>
                                <div className="space-y-2">
                                    {[
                                        { id: "All", label: "Semua", color: "bg-blue-500" },
                                        { id: "SUV", label: "SUV", color: "bg-emerald-400" },
                                        { id: "Sport", label: "Sport", color: "bg-rose-400" },
                                        { id: "Sedan", label: "Sedan", color: "bg-indigo-400" },
                                        { id: "Coupe", label: "Coupe", color: "bg-amber-400" },
                                        { id: "Luxury", label: "Luxury", color: "bg-violet-400" },
                                    ].map((type) => (
                                        <button
                                            key={type.id}
                                            onClick={() => setFilterType(type.id)}
                                            className={`w-full text-left px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === type.id
                                                ? `${type.color} text-white shadow-xl shadow-${type.color.split('-')[1]}-400/30`
                                                : "bg-slate-50 hover:bg-white hover:border-blue-200 text-slate-500 border-2 border-transparent"
                                                }`}
                                        >
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 bg-white rounded-[32px] shadow-xl shadow-blue-500/5 border border-slate-100">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Rentang Harga</h3>
                                <div className="space-y-6">
                                    <div className="px-2">
                                        <input
                                            type="range"
                                            min="500000"
                                            max="10000000"
                                            step="500000"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                                            className="w-full accent-primary h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                        />
                                    </div>
                                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Min</span>
                                            <span className="text-sm font-black text-slate-900">Rp 500rb</span>
                                        </div>
                                        <div className="h-8 w-[2px] bg-slate-200" />
                                        <div className="flex flex-col text-right">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Max</span>
                                            <span className="text-sm font-black text-primary">Rp {(maxPrice / 1000).toLocaleString('id-ID')}rb</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Grid */}
                        <div className="flex-1">
                            {filteredCars.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {filteredCars.map((car) => (
                                        <CarCard key={car.id} car={car} />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-center">
                                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
                                        <Search className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">No cars found</h3>
                                    <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

function CarCard({ car }: { car: any }) {
    return (
        <div className="bg-white rounded-[40px] overflow-hidden border border-slate-200 shadow-2xl hover:shadow-primary/10 transition-all group relative z-10">
            <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover opacity-100 grayscale-0 brightness-100 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 bg-primary text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                    {car.type}
                </div>
            </div>
            <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h3 className="text-2xl font-black text-slate-950 group-hover:text-primary transition-colors leading-tight uppercase tracking-tighter">{car.name}</h3>
                        <p className="text-[11px] text-slate-600 font-black uppercase tracking-widest mt-2">{car.brand}</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-baseline justify-end gap-1">
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">Rp</span>
                            <span className="text-3xl font-black text-slate-950">{(car.price / 1000).toLocaleString('id-ID')}rb</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest block mt-1">per hari</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-10">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Trans</p>
                        <p className="text-[10px] font-black text-slate-900">{car.transmission}</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Seats</p>
                        <p className="text-[10px] font-black text-slate-900">{car.seats} Kursi</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Fuel</p>
                        <p className="text-[10px] font-black text-slate-900">{car.fuel}</p>
                    </div>
                </div>

                <Link
                    href={`/cars/${car.id}`}
                    className="block w-full text-center bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 active:scale-95"
                >
                    Sewa Sekarang
                </Link>
            </div>
        </div>
    )
}
