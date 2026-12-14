"use client";

import { Phone, MapPin, MessageCircle, ShieldCheck, ArrowUp } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/mockData";

interface FooterProps {
  onOpenConsultModal: () => void;
}

export default function Footer({ onOpenConsultModal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
            {/* ستون معرفی برند */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl">
                  {SITE_CONFIG.fullName.charAt(0)}
                </div>
                <div>
                  <div className="font-black text-white text-lg">
                    {SITE_CONFIG.fullName}
                  </div>
                  <div className="text-xs text-slate-400">{SITE_CONFIG.tagline}</div>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                برندسازی یک فرآیند بلندمدت و سودآور است. ما به کسب‌وکارها کمک می‌کنیم با
                استراتژی دقیق، هویت متمایز و سیستم فروش اصولی در بازار رقابتی بدرخشند.
              </p>

              <button
                onClick={onOpenConsultModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-amber-400 hover:bg-amber-500 hover:text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              >
                رزرو وقت مشاوره اختصاصی
              </button>
            </div>

            {/* ستون دسترسی سریع */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-bold text-white text-sm">دسترسی سریع</h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-amber-400 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون اطلاعات تماس و مجوزها */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-bold text-white text-sm">ارتباط مستقیم و دفتر مرکزی</h3>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span dir="ltr">{SITE_CONFIG.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span dir="ltr">واتس‌اپ: {SITE_CONFIG.whatsapp}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
              </div>

              {/* جایگاه نماد اعتماد */}
              <div className="pt-2 flex items-center gap-3">
                <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>محل درج نماد اعتماد الکترونیکی</span>
                </div>
              </div>
            </div>
          </div>

          {/* ردیف کپی‌رایت */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>{SITE_CONFIG.copyright}</p>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>بازگشت به بالای صفحه</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* دکمه شناور ارتباط سریع در واتس‌اپ */}
      <button
        onClick={onOpenConsultModal}
        title="گفتگو و رزرو مشاوره"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/30 hover:bg-emerald-500 transition-all cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">مشاوره در واتس‌اپ</span>
      </button>
    </>
  );
}