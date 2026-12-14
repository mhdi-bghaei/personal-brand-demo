"use client";

import { useState } from "react";
import { Menu, X, ShoppingBag, User, PhoneCall } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/mockData";

interface NavbarProps {
  onOpenConsultModal: () => void;
  onOpenCart: () => void;
  cartCount?: number;
}

export default function Navbar({ onOpenConsultModal, onOpenCart, cartCount = 0 }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* لوگو و هویت برند شخصی */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center font-black text-xl shadow-sm group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
            {SITE_CONFIG.fullName.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight">
              {SITE_CONFIG.fullName}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </a>

        {/* منوی دسکتاپ */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* دکمه‌های عملیاتی (آماده توسعه پنل و فروشگاه) */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href="#courses"
            title="سبد خرید و دوره‌ها"
            className="relative p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
              {cartCount.toLocaleString("fa-IR")}
            </span>
          </a>

          <button
            onClick={onOpenCart}
            title="مشاهده سبد خرید"
            className="relative p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
              {cartCount.toLocaleString("fa-IR")}
            </span>
          </button>

          <button
            onClick={onOpenConsultModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-slate-500" />
            <span>ورود / عضویت</span>
          </button>

          <button
            onClick={onOpenConsultModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 shadow-sm transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            <span>رزرو مشاوره</span>
          </button>
        </div>

        {/* دکمه منوی موبایل */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="باز کردن منو"
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* کشوی منوی موبایل */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultModal();
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold"
            >
              رزرو جلسه مشاوره
            </button>
          </div>
        </div>
      )}
    </header>
  );
}