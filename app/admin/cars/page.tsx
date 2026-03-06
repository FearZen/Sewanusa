"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Search, MoreVertical, Edit2, Trash2, X, Image as ImageIcon } from "lucide-react"
import { db, Car, CarType } from "@/lib/db"

export default function AdminCarsPage() {
    const [cars, setCars] = React.useState<Car[]>([])
    const [isModalOpen, setIsModalOpen] = React.useState(false)
    const [editingCar, setEditingCar] = React.useState<Car | null>(null)
    const [searchQuery, setSearchQuery] = React.useState("")

    const loadCars = async () => {
        const data = await db.getCars()
        setCars(data)
    }

    React.useEffect(() => { loadCars() }, [])

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this vehicle?")) {
            await db.deleteCar(id)
            loadCars()
        }
    }

    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search armada..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary shadow-sm transition-all"
                    />
                </div>
                <button
                    onClick={() => { setEditingCar(null); setIsModalOpen(true); }}
                    className="w-full md:w-auto bg-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
                >
                    <Plus size={16} />
                    Add New Vehicle
                </button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Armada</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Brand / Type</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Seats / Fuel</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Price / Day</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredCars.map((car) => (
                                <tr key={car.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-10 rounded-lg overflow-hidden bg-slate-100">
                                                <img src={car.image} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black uppercase tracking-tight text-slate-900">{car.name}</p>
                                                {car.isLuxury && <span className="text-[8px] font-black uppercase tracking-widest text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded-md">Luxury</span>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-bold text-slate-600">{car.brand}</p>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-primary mt-0.5">{car.type}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-bold text-slate-600">{car.seats} Seats</p>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-0.5">{car.fuel}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-black text-slate-900">Rp {(car.price / 1000).toLocaleString('id-ID')}rb</p>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => { setEditingCar(car); setIsModalOpen(true); }}
                                                className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg transition-all"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(car.id)}
                                                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal CRUD */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden"
                        >
                            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">
                                    {editingCar ? 'Update Armada' : 'Add New Vehicle'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8">
                                <CarForm
                                    initialData={editingCar}
                                    onSuccess={() => { setIsModalOpen(false); loadCars(); }}
                                />
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

function CarForm({ initialData, onSuccess }: { initialData: Car | null, onSuccess: () => void }) {
    const [formData, setFormData] = React.useState<Omit<Car, "id">>(initialData || {
        name: "",
        brand: "",
        type: "SUV",
        price: 0,
        transmission: "Otomatis",
        fuel: "Bensin",
        seats: 5,
        image: "",
        isLuxury: false
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (initialData) {
            await db.updateCar(initialData.id, formData)
        } else {
            await db.addCar(formData)
        }
        onSuccess()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nama Armada</label>
                    <input
                        type="text" required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary transition-all"
                        placeholder="Contoh: Mercedes-Benz S-Class"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Brand</label>
                    <input
                        type="text" required
                        value={formData.brand}
                        onChange={e => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary transition-all"
                        placeholder="Contoh: Mercedes"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tipe Kendaraan</label>
                    <select
                        value={formData.type}
                        onChange={e => setFormData({ ...formData, type: e.target.value as CarType })}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary transition-all"
                    >
                        <option value="SUV">SUV</option>
                        <option value="Sport">Sport</option>
                        <option value="Sedan">Sedan</option>
                        <option value="Coupe">Coupe</option>
                        <option value="Luxury">Luxury</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Harga per Hari (Rp)</label>
                    <input
                        type="number" required
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: parseInt(e.target.value) })}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary transition-all"
                        placeholder="Contoh: 3500000"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Img URL</label>
                    <div className="relative">
                        <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text" required
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                            className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-primary transition-all"
                            placeholder="https://..."
                        />
                    </div>
                </div>
                <div className="flex items-center gap-3 pt-8 px-2">
                    <input
                        type="checkbox"
                        checked={formData.isLuxury}
                        onChange={e => setFormData({ ...formData, isLuxury: e.target.checked })}
                        className="w-5 h-5 rounded-md accent-primary"
                    />
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-900">Mark as Luxury Armada</label>
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <button
                    type="submit"
                    className="flex-grow bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all active:scale-95"
                >
                    {initialData ? 'Update Armada' : 'Save Vehicle'}
                </button>
            </div>
        </form>
    )
}
