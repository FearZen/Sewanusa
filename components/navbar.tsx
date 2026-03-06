"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Koleksi", href: "/cars" },
    { name: "Luxury", href: "/luxury", badge: "VIP" },
    { name: "Testimonial", href: "/#testimonial" },
    { name: "About", href: "/#about" },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)
    const pathname = usePathname()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="relative flex items-center gap-2">
                        <Image
                            src="/logo.png"
                            alt="SewaNusa Logo"
                            width={140}
                            height={40}
                            className="h-9 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-black uppercase tracking-widest transition-all hover:text-primary",
                                    pathname === link.href ? "text-primary" : "text-slate-500"
                                )}
                            >
                                {link.name}
                                {link.badge && (
                                    <span className="ml-1.5 bg-primary/10 text-[8px] px-1.5 py-0.5 rounded-md text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                        {link.badge}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Auth/CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="/login"
                            className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-8 py-3 rounded-full hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-95"
                        >
                            Log masuk
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "block px-3 py-4 text-sm font-black uppercase tracking-widest rounded-lg transition-all",
                                        pathname === link.href
                                            ? "bg-primary text-white shadow-lg shadow-primary/20"
                                            : "text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                <Link
                                    href="/login"
                                    className="w-full text-center py-3 text-sm font-medium border border-border rounded-lg"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="w-full text-center py-3 text-sm font-medium bg-primary text-white rounded-lg"
                                >
                                    Sign up
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
