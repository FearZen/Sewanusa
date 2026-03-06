import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export default function Footer() {
    return (
        <footer className="bg-slate-50 text-slate-600 py-16 border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* About */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <Image
                                src="/logo.png"
                                alt="SewaNusa Logo"
                                width={160}
                                height={45}
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-sm leading-relaxed font-bold text-slate-600">
                            Layanan sewa mobil premium terpercaya dengan berbagai pilihan kendaraan mewah dan komersial untuk setiap kebutuhan Anda. Rasakan kenyamanan dan gaya di jalan bersama SewaNusa.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors bg-white p-2 rounded-lg hover:scale-110 shadow-sm border border-slate-100"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors bg-white p-2 rounded-lg hover:scale-110 shadow-sm border border-slate-100"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors bg-white p-2 rounded-lg hover:scale-110 shadow-sm border border-slate-100"><Instagram className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-slate-900 font-black uppercase tracking-widest text-xs">Tautan Cepat</h3>
                        <ul className="space-y-4 text-sm font-bold text-slate-600">
                            <li><Link href="/" className="hover:text-primary transition-colors">Beranda</Link></li>
                            <li><Link href="/cars" className="hover:text-primary transition-colors">Koleksi Mobil</Link></li>
                            <li><Link href="/#luxury" className="hover:text-primary transition-colors">Mobil Mewah</Link></li>
                            <li><Link href="/#about" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h3 className="text-slate-900 font-black uppercase tracking-widest text-xs">Hubungi Kami</h3>
                        <ul className="space-y-4 text-sm font-bold text-slate-600">
                            <li className="flex gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-slate-600">Jl. Sudirman No. 123, Jakarta Pusat, Indonesia</span>
                            </li>
                            <li className="flex gap-3">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-slate-600">(+62) 812 3456 7890</span>
                            </li>
                            <li className="flex gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-slate-600">halo@sewanusa.id</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h3 className="text-slate-900 font-black uppercase tracking-widest text-xs">Newsletter</h3>
                        <p className="text-sm font-medium">Berlangganan untuk mendapatkan pembaruan dan penawaran terbaru.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Alamat Email"
                                className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-bold text-slate-900"
                            />
                            <button
                                type="submit"
                                className="bg-primary text-white text-xs font-black uppercase tracking-widest py-3 rounded-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-95"
                            >
                                Berlangganan
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <p>© 2026 SewaNusa Rentcar. Hak Cipta Dilindungi.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
                        <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
                        <a href="#" className="hover:text-primary transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
