"use client";

import { motion } from "framer-motion";
import { ArrowLeft, FileText, Award, CheckCircle2 } from "lucide-react";
import { HERO_STATS, SITE_CONFIG } from "@/data/mockData";

interface HeroProps {
  onOpenResumeModal: () => void;
  onOpenConsultModal: () => void;
}

export default function Hero({ onOpenResumeModal, onOpenConsultModal }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80 pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200/70">
      {/* المان‌های نوری ظریف پس‌زمینه */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-slate-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ستون متن و معرفی */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7 text-right"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-800 text-xs sm:text-sm font-bold">
              <Award className="w-4 h-4 text-amber-600" />
              <span>{SITE_CONFIG.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.35]">
              برندسازی اصولی، آغاز یک{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-600 to-amber-500">
                مسیر سودآور و پایدار
              </span>{" "}
              برای کسب‌وکار شماست
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              من <strong className="text-slate-900">{SITE_CONFIG.fullName}</strong> هستم؛ با
              تکیه بر بیش از یک دهه تجربه اجرایی در بازار ایران، به مدیران و صاحبان کسب‌وکار
              کمک می‌کنم تا جایگاه برند خود را تثبیت کنند، هزینه‌های جذب مشتری را کاهش دهند و
              فروش خود را هدفمند افزایش دهند.
            </p>

            {/* دکمه‌های اقدام */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenConsultModal}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-slate-900 text-white font-bold text-sm sm:text-base hover:bg-slate-800 shadow-lg shadow-slate-900/15 transition-all cursor-pointer"
              >
                <span>رزرو جلسه مشاوره اختصاصی</span>
                <ArrowLeft className="w-5 h-5 text-amber-400" />
              </button>

              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-slate-800 border border-slate-300 font-bold text-sm sm:text-base hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer"
              >
                <FileText className="w-5 h-5 text-amber-600" />
                <span>مشاهده رزومه و سوابق</span>
              </button>
            </div>

            {/* باکس‌های آمار کلیدی */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-slate-200/80">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 shadow-xs"
                >
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ستون قاب تصویر پرتره */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* کادر تزئینی پشت تصویر */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-slate-900/10 to-transparent -rotate-3" />

              {/* جایگاه عکس پرتره کارفرما */}
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 aspect-[4/5] overflow-hidden shadow-2xl flex flex-col items-center justify-between p-8 text-center">
                <div className="w-full flex justify-between items-center text-xs text-slate-400">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-amber-300 font-semibold">
                    مشاور ارشد برند
                  </span>
                  <span>Executive Profile</span>
                </div>

                {/* آواتار گرافیکی موقت تا زمان جایگذاری عکس واقعی */}
                <div className="my-auto flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 p-1 shadow-xl mb-5">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl font-black text-amber-400">
                      {SITE_CONFIG.fullName.split(" ").map((n) => n[0]).join("‌")}
                    </div>
                  </div>
                  <h2 className="text-xl font-extrabold text-white">{SITE_CONFIG.fullName}</h2>
                  <p className="text-sm text-slate-400 mt-1">{SITE_CONFIG.tagline}</p>
                  <span className="mt-4 text-[11px] text-slate-500 border border-slate-700 px-3 py-1 rounded-lg">
                    محل قرارگیری تصویر پرتره اختصاصی شما
                  </span>
                </div>

                {/* کارت شناور اعتبار */}
                <div className="w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center gap-3 text-right">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      طراح مدل انحصاری رشد و توسعه برند
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      همراهی با بیش از ۱۴۰ برند ملی و بین‌المللی
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}