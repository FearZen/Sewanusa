"use client"

import * as React from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
    Users, Fuel, Gauge, Shield, ShieldCheck,
    MapPin, Calendar, Clock, CreditCard, Star,
    ArrowLeft, CheckCircle2, ChevronDown
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { db, Car as CarType } from "@/lib/db"

export default function CarDetailPage() {
    const params = useParams()
    const [car, setCar] = React.useState<CarType | null>(null)
    const [isLoading, setIsLoading] = React.useState(true)

    React.useEffect(() => {
        const loadCar = async () => {
            if (params.id) {
                const data = await db.getCar(params.id as string)
                setCar(data || null)
            }
            setIsLoading(false)
        }
        loadCar()
    }, [params.id])

    if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    if (!car) return <div className="min-h-screen flex items-center justify-center">Car not found</div>

    return (
        <div className="min-h-screen flex flex-col pt-20">
            <Navbar />

            <main className="flex-grow bg-slate-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Link
                        href="/cars"
                        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-all mb-12 border-b-2 border-transparent hover:border-primary pb-1 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Kembali ke Koleksi
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left Content: Images and Specs */}
                        <div className="lg:col-span-12 xl:col-span-8 flex flex-col gap-12">
                            <section className="bg-white p-4 rounded-[40px] border border-slate-100 shadow-2xl shadow-blue-500/5 overflow-hidden">
                                <div className="relative aspect-video rounded-[32px] overflow-hidden">
                                    <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                                </div>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-blue-500/5 space-y-6">
                                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Tentang {car.name}</h2>
                                    <p className="text-slate-600 leading-relaxed font-bold">
                                        {car.name} menawarkan perpaduan sempurna antara performa, kemewahan, dan keamanan. Dibuat untuk memberikan pengalaman berkendara yang tak tertandingi, kendaraan ini dilengkapi dengan teknologi terbaru dan material premium.
                                    </p>
                                    <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                                        <div className="flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-xl text-sm font-bold">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Termasuk GPS
                                        </div>
                                        <div className="flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-xl text-sm font-bold">
                                            <Shield className="w-4 h-4" />
                                            Asuransi Lengkap
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-blue-500/5 space-y-8">
                                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Spesifikasi</h2>
                                    <div className="grid grid-cols-2 gap-8">
                                        <SpecItem icon={<Gauge />} label="Transmisi" value={car.transmission === "Automatic" ? "Otomatis" : car.transmission} />
                                        <SpecItem icon={<Users />} label="Kapasitas" value={`${car.seats} Kursi`} />
                                        <SpecItem icon={<Fuel />} label="Bahan Bakar" value={car.fuel === "Petrol" ? "Bensin" : car.fuel} />
                                        <SpecItem icon={<Star />} label="Model" value="Terbaru 2024" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Content: Booking Card */}
                        <div className="lg:col-span-12 xl:col-span-4 lg:sticky lg:top-32 h-fit">
                            <div className="bg-white p-10 rounded-[40px] border border-blue-100 shadow-2xl space-y-10 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-2 bg-primary" />

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{car.name}</h1>
                                        <div className="bg-primary/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase text-primary tracking-widest">Premium</div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-primary">Rp {(car.price / 1000).toLocaleString('id-ID')}rb</span>
                                        <span className="text-sm font-bold text-slate-400">/ Hari</span>
                                    </div>
                                </div>

                                <form className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-900 ml-1 block">Lokasi Penjemputan</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                                <select className="w-full pl-11 pr-4 py-5 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-sm font-black appearance-none text-slate-900 shadow-sm transition-all">
                                                    <option>Bandara Soekarno-Hatta</option>
                                                    <option>Pusat Kota (Sudirman)</option>
                                                    <option>Area BSD / Tangerang</option>
                                                </select>
                                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900 pointer-events-none" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-900 ml-1 block">Tanggal Sewa</label>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                                <input
                                                    type="date"
                                                    className="w-full pl-11 pr-4 py-5 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-sm font-black text-slate-900 shadow-sm transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full bg-primary text-white py-5 rounded-3xl font-black text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 transition-all active:scale-95 uppercase tracking-widest">
                                        Pesan Sekarang
                                    </button>

                                    <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
                                        Tanpa kartu kredit untuk memesan. <br /> Pembatalan gratis kapan saja.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

function SpecItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-transform group-hover:scale-110">
                {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
            </div>
            <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</span>
                <span className="text-base font-black text-slate-900">{value}</span>
            </div>
        </div>
    )
}
