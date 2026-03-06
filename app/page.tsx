import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import FeaturedCars from "@/components/featured-cars";
import Footer from "@/components/footer";
import { CheckCircle2, ShieldCheck, Zap, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Hero />

        {/* Features Section - Pastel Green */}
        <section className="py-24 border-y border-emerald-100 bg-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="group flex flex-col items-center text-center gap-6 p-10 bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-500">
                <div className="w-20 h-20 rounded-3xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:rotate-12 transition-transform">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white">Pemesanan Aman</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-bold leading-relaxed">Data Anda selalu aman dengan sistem keamanan tingkat tinggi.</p>
                </div>
              </div>

              <div className="group flex flex-col items-center text-center gap-6 p-10 bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-500">
                <div className="w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:rotate-12 transition-transform">
                  <Zap className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white">Persetujuan Cepat</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-bold leading-relaxed">Mobil siap dalam waktu kurang dari 30 menit setelah pemesanan.</p>
                </div>
              </div>

              <div className="group flex flex-col items-center text-center gap-6 p-10 bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-2 transition-all duration-500">
                <div className="w-20 h-20 rounded-3xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:rotate-12 transition-transform">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white">Harga Terbaik</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-bold leading-relaxed">Kami menjamin tarif kompetitif untuk semua kendaraan premium kami.</p>
                </div>
              </div>

              <div className="group flex flex-col items-center text-center gap-6 p-10 bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-rose-500/10 hover:-translate-y-2 transition-all duration-500">
                <div className="w-20 h-20 rounded-3xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:rotate-12 transition-transform">
                  <Heart className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white">Dukungan 24/7</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-bold leading-relaxed">Tim kami siap membantu Anda kapan saja dan di mana saja.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-amber-50">
          <FeaturedCars />
        </div>

        {/* About Section - Pastel Rose */}
        <section id="about" className="py-24 overflow-hidden bg-rose-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-primary/20 rounded-[40px] -rotate-3 -z-10 blur-xl" />
                <div className="bg-white rounded-[40px] p-4 overflow-hidden shadow-2xl border border-rose-100">
                  <img
                    src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800"
                    alt="SewaNusa cars"
                    className="rounded-[32px] w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-8">
                <span className="text-primary font-black uppercase tracking-widest text-xs mb-4 block">Tentang Kami</span>
                <h2 className="text-4xl lg:text-5xl font-black leading-tight text-slate-900 uppercase tracking-tighter">Kenyamanan & <span className="text-primary">Keamanan</span> Anda Prioritas Kami</h2>
                <p className="text-lg text-slate-600 font-bold leading-relaxed">
                  Didirikan pada tahun 2019, <span className="text-slate-900 font-black">SewaNusa</span> telah menjadi nama terpercaya dalam penyewaan mobil premium di Indonesia. Kami tidak hanya menyediakan mobil; kami menyediakan gerbang menuju perjalanan yang tak terlupakan.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Armada Mewah & Terbaru", "Pilihan Sewa Fleksibel", "Asuransi Lengkap", "Bersih & Higienis"].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-bold text-sm">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section - Pastel Violet (Bright!) */}
        <section id="testimonial" className="py-24 bg-violet-50 text-slate-900 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.1),transparent)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.1),transparent)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-violet-600 font-black uppercase tracking-widest text-xs mb-4 block">Apa Kata Mereka</span>
            <h2 className="text-4xl lg:text-5xl font-black mb-16 uppercase tracking-tight text-slate-900">Suara <span className="text-violet-600">Pelanggan</span></h2>

            <div className="max-w-3xl mx-auto">
              <div className="p-12 rounded-[40px] bg-white border border-violet-100 shadow-xl shadow-violet-500/5 italic text-xl md:text-2xl font-medium leading-relaxed text-slate-700">
                "Pengalaman sewa mobil di SewaNusa sangat luar biasa. Mulai dari koleksi mobilnya yang premium sampai pelayanannya yang profesional, semuanya melebihi ekspektasi saya. Menjelajahi kota dengan G-Class adalah pengalaman terbaik!"
                <div className="mt-8 not-italic flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-violet-400">
                    <img src="https://i.pravatar.cc/150?u=1" alt="User" />
                  </div>
                  <span className="text-lg font-black text-slate-900 uppercase tracking-tight">Alexander Wright</span>
                  <span className="text-xs text-violet-600 font-black uppercase tracking-widest">Eksekutif Bisnis</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
