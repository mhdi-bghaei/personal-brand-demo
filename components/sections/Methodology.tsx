"use client";

import { motion } from "framer-motion";
import { Sparkles, Layers, BarChart3, ShieldCheck, ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/mockData";

interface MethodologyProps {
  onOpenConsultModal: () => void;
}

const STEPS = [
  {
    step: "۰۱",
    title: "عارضه‌یابی و کشف گلوگاه‌ها",
    desc: "تحلیل وضعیت فعلی برند، رقبا و رفتار مشتریان برای شناسایی نقاط هدررفت بودجه.",
    icon: BarChart3,
  },
  {
    step: "۰۲",
    title: "معماری هویت و جایگاه‌سازی",
    desc: "تعریف مزیت رقابتی منحصربه‌فرد تا مشتری به جای قیمت، به خاطر اعتبار شما خرید کند.",
    icon: Layers,
  },
  {
    step: "۰۳",
    title: "سیستم‌سازی فروش و رشد پایدار",
    desc: "طراحی قیف فروش قابل تکرار و نظارت بر اجرا برای تبدیل برند به یک دارایی سودآور.",
    icon: ShieldCheck,
  },
];

export default function Methodology({ onOpenConsultModal }: MethodologyProps) {
  return (
    <section id="methodology" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] bg-slate-900 text-white p-8 sm:p-12 lg:p-14 shadow-2xl"
        >
          {/* افکت نوری پس‌زمینه */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
            {/* ستون معرفی متدولوژی */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>چارچوب انحصاری رشد برند</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                مدل سه‌گانه تحول و رشد پایدار برند
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                حاصل بیش از ۱۷ سال تجربه میدانی {SITE_CONFIG.fullName} در پروژه‌های ملی،
                تدوین یک نقشه راه شفاف و بدون پیچیدگی‌های تئوریک است که کسب‌وکار شما را
                گام‌به‌گام از رقابت قیمتی خارج کرده و به رهبر بازار تبدیل می‌کند.
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenConsultModal}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  <span>دریافت نقشه راه اختصاصی کسب‌وکار</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ستون ۳ گام متدولوژی */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-2xl font-black text-white/20">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}