'use client'
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Utensils, Menu, X, LogOut, User, LayoutDashboard, ShoppingBag, ChevronDown } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Scroll করলে Navbar এর ব্যাকগ্রাউন্ড আরও একটু গাঢ় হবে
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    const isAdmin = user?.role === "admin";

    const publicRoutes = [
        { name: "Home", path: "/" },
        { name: "Menu", path: "/menu" },
        { name: "About", path: "/about" },
        { name: "Blogs", path: "/blogs" },
        { name: "Contact", path: "/contact" },
    ];

    const handleSignOut = async () => {
        await authClient.signOut({
            callbackURL: "/login",
        });
    };

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-[#070b13]/90 backdrop-blur-md border-b border-[#1e2d4a]/80 shadow-lg shadow-black/20"
            : "bg-[#0d1527]/70 backdrop-blur-sm border-b border-[#1e2d4a]/40"
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* বাম দিকে Logo + Name */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="p-2.5 bg-gradient-to-br from-[#ff771c] to-[#e65c00] text-white rounded-xl shadow-md shadow-[#ff771c]/20 group-hover:scale-105 transition-transform duration-300">
                                <Utensils className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-extrabold tracking-wider text-white">
                                Flavor<span className="bg-gradient-to-r from-[#ff771c] to-[#ff9d5c] bg-clip-text text-transparent">Mind</span>
                            </span>
                        </Link>
                    </div>

                    {/* মাঝখানে Public Routes (Desktop) */}
                    <div className="hidden md:flex items-center space-x-1">
                        {publicRoutes.map((route) => {
                            const isActive = pathname === route.path;
                            return (
                                <Link
                                    key={route.path}
                                    href={route.path}
                                    className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-lg group ${isActive ? "text-[#ff771c]" : "text-slate-400 hover:text-white"
                                        }`}
                                >
                                    {route.name}
                                    {/* হোভার ও অ্যাক্টিভ বার অ্যানিমেশন */}
                                    <span className={`absolute bottom-0 left-4 right-4 h-[2px] bg-[#ff771c] transition-all duration-300 rounded-full ${isActive ? "scale-x-100 opacity-100 shadow-[0_0_8px_#ff771c]" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                                        }`} />
                                </Link>
                            );
                        })}
                    </div>

                    {/* ডান দিকে dynamic profile/login buttons (Desktop) */}
                    <div className="hidden md:flex items-center gap-4">
                        {!isPending && (
                            <>
                                {user ? (
                                    <div className="relative">
                                        {/* Profile Trigger Button */}
                                        <button
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className="flex items-center gap-2 px-3 py-1.5 bg-[#131e35] hover:bg-[#1c2c4e] border border-[#243761] rounded-xl transition-all duration-300 focus:outline-none group"
                                        >
                                            <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#16223f] border border-[#ff771c]/40 shadow-sm shrink-0">
                                                {user.image ? (
                                                    <img src={user.image} alt="Profile" className="object-cover w-full h-full" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-[#ff771c] font-bold text-sm bg-[#ff771c]/10">
                                                        {user.name?.[0]?.toUpperCase()}
                                                    </div>
                                                )}
                                            </div>
                                            <ChevronDown className={`w-4 h-4 text-slate-400 group-hover:text-white transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {/* Premium Dropdown Menu */}
                                        {dropdownOpen && (
                                            <div className="absolute right-0 mt-3 w-56 bg-[#0d1527] border border-[#243761] rounded-2xl shadow-2xl shadow-black/80 py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-200">

                                                {/* User Summary Card inside Dropdown */}
                                                <div className="px-4 py-3 border-b border-[#1e2d4a] mb-1">
                                                    <p className="text-xs font-semibold text-white truncate">{user.name || "User"}</p>
                                                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</p>
                                                </div>

                                                {isAdmin ? (
                                                    <Link
                                                        href="/admin"
                                                        onClick={() => setDropdownOpen(false)}
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-[#ff771c]/10 hover:text-[#ff771c] transition-colors font-medium"
                                                    >
                                                        <LayoutDashboard className="w-4 h-4 text-[#ff771c]" />
                                                        Admin Dashboard
                                                    </Link>
                                                ) : (
                                                    <>
                                                        <Link
                                                            href="/customer/profile"
                                                            onClick={() => setDropdownOpen(false)}
                                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-[#16223f] hover:text-white transition-colors"
                                                        >
                                                            <User className="w-4 h-4 text-slate-400" />
                                                            My Profile
                                                        </Link>
                                                        <Link
                                                            href="/customer/orders"
                                                            onClick={() => setDropdownOpen(false)}
                                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-[#16223f] hover:text-white transition-colors"
                                                        >
                                                            <ShoppingBag className="w-4 h-4 text-slate-400" />
                                                            Track Orders
                                                        </Link>
                                                    </>
                                                )}
                                                <div className="border-t border-[#1e2d4a] my-1"></div>
                                                <button
                                                    onClick={() => {
                                                        setDropdownOpen(false);
                                                        handleSignOut();
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 transition-colors text-left font-medium"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    Sign Out
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-4">
                                        <Link
                                            href="/login"
                                            className="text-sm font-medium text-slate-300 hover:text-[#ff771c] transition-colors"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="text-sm font-semibold bg-gradient-to-r from-[#ff771c] to-[#e65c00] hover:from-[#e65c00] hover:to-[#cc5200] text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-[#ff771c]/10 hover:shadow-[#ff771c]/20 hover:scale-[1.02] active:scale-[0.98]"
                                        >
                                            Get Started
                                        </Link>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Hamburger Menu Toggle (Mobile) */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-slate-400 hover:text-white hover:bg-[#16223f] rounded-xl focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Drawer Navigation */}
            {isOpen && (
                <div className="md:hidden bg-[#0d1527] border-b border-[#1e2d4a] px-4 pt-2 pb-6 space-y-1.5 shadow-xl animate-in slide-in-from-top-5 duration-300">
                    {publicRoutes.map((route) => (
                        <Link
                            key={route.path}
                            href={route.path}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${pathname === route.path
                                ? "bg-[#ff771c]/10 text-[#ff771c] border-l-4 border-[#ff771c]"
                                : "text-slate-300 hover:bg-[#16223f] hover:text-white"
                                }`}
                        >
                            {route.name}
                        </Link>
                    ))}

                    <div className="pt-4 border-t border-[#1e2d4a]/60 flex flex-col gap-2.5">
                        {user ? (
                            <>
                                <div className="px-4 py-2 bg-[#131e35]/50 border border-[#243761]/40 rounded-xl mb-1">
                                    <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                                </div>
                                {isAdmin ? (
                                    <Link
                                        href="/admin"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-[#ff771c]/10 hover:text-[#ff771c]"
                                    >
                                        <LayoutDashboard className="w-5 h-5" /> Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/customer/profile"
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-[#16223f]"
                                        >
                                            <User className="w-5 h-5" /> Profile
                                        </Link>
                                        <Link
                                            href="/customer/orders"
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-[#16223f]"
                                        >
                                            <ShoppingBag className="w-5 h-5" /> Orders
                                        </Link>
                                    </>
                                )}
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        handleSignOut();
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-left rounded-xl text-base font-medium text-rose-400 hover:bg-rose-500/10"
                                >
                                    <LogOut className="w-5 h-5" /> Sign Out
                                </button>
                            </>
                        ) : (
                            <div className="flex flex-col gap-2 pt-2">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="text-center w-full py-2.5 border border-[#243761] hover:bg-[#16223f] rounded-xl text-slate-300 text-sm font-medium transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => setIsOpen(false)}
                                    className="text-center w-full py-2.5 bg-gradient-to-r from-[#ff771c] to-[#e65c00] rounded-xl text-white font-semibold text-sm shadow-md"
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}