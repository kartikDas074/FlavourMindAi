'use client'
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    BarChart3,
    UtensilsCrossed,
    ShoppingBag,
    BookOpen,
    Star,
    Settings,
    ArrowLeft
} from "lucide-react";

export default function AdminSidebar() {
    const pathname = usePathname();

    // স্ক্রিনশটের ফোল্ডার স্ট্রাকচার অনুযায়ী সব অ্যাডমিন সাব-রাউট
    const adminRoutes = [
        { name: "Sales / Overview", path: "/admin/sales", icon: BarChart3 },
        { name: "Manage Menu", path: "/admin/menu", icon: UtensilsCrossed },
        { name: "Orders Tracker", path: "/admin/orders", icon: ShoppingBag },
        // { name: "Blogs Admin", path: "/admin/blogs", icon: BookOpen },
        { name: "Reviews Management", path: "/admin/reviews", icon: Star },
        // { name: "System Settings", path: "/admin/settings", icon: Settings },
    ];

    return (
        <aside className="w-64 min-h-screen bg-[#0d1527] border-r border-[#1e2d4a] flex flex-col justify-between hidden md:flex">
            <div className="p-4">
                {/* Top Branding/Context Area */}
                <div className="mb-6 px-2 py-3 bg-[#111a30] border border-[#1e2d4a] rounded-xl">
                    <p className="text-[10px] font-bold tracking-wider text-[#ff771c] uppercase">Control Panel</p>
                    <h3 className="text-sm font-bold text-white mt-0.5">Admin Management</h3>
                </div>

                {/* Sidebar Links */}
                <nav className="space-y-1">
                    {adminRoutes.map((route) => {
                        const Icon = route.icon;
                        const isActive = pathname === route.path;

                        return (
                            <Link
                                key={route.path}
                                href={route.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${isActive
                                    ? "bg-[#ff771c] text-white shadow-lg shadow-[#ff771c]/15"
                                    : "text-slate-400 hover:bg-[#16223f] hover:text-white"
                                    }`}
                            >
                                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#ff771c]'}`} />
                                {route.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Back to main client landing website option */}
            <div className="p-4 border-t border-[#1e2d4a]">
                <Link
                    href="/"
                    className="flex items-center gap-2 px-3 py-2.5 w-full rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#16223f] transition-all"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Return to Live Restaurant
                </Link>
            </div>
        </aside>
    );
}