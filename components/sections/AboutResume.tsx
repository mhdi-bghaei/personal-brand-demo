"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle, FileSpreadsheet, Building2 } from "lucide-react";
import { RESUME_TIMELINE, SITE_CONFIG } from "@/data/mockData";

interface AboutResumeProps {
  onOpenResumeModal: () => void;
}

const INDUSTRIES = [
  "کلینیک‌های زیبایی و پزشکی",
  "صنایع آرایشی و بهداشتی",
  "صنایع غذایی و FMCG",
  "ساختمان و دکوراسیون",
  "آکادمی‌ها و مدرسین",
  "فروشگاه‌های زنجیره‌ای",
];

export default function AboutResume({ onOpenResumeModal }: AboutResumeProps) {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ستون بیوگرافی و حوزه‌های تخصصی */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-sm">
              <Briefcase className="w-4 h-4" />
              <span>درباره من و سوابق اجرایی</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              مسیر حرفه‌ای {SITE_CONFIG.fullName}؛ تلفیق تجربه میدانی و علم روز برندینگ
            </h2>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              فعالیت حرفه‌ای خود را از سال ۱۳۸۶ در حوزه تبلیغات، بازاریابی و توسعه کسب‌وکار
              آغاز کردم. طی این سال‌ها افتخار همکاری و مشاوره با برندهای صاحب‌نام در صنایع
              مختلف را داشته‌ام و تمرکز اصلی من بر تبدیل ایده‌های خام به سیستم‌های فروش
              قابل تکرار و سودآور است.
            </p>

            {/* تگ‌های صنایع */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-slate-400" />
                <span>صنایع کلیدی دارای تجربه مشاوره:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry) => (
                  <span
                    key={industry}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-amber-600" />
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>مشاهده رزومه کامل و مدارک</span>
              </button>
            </div>
          </motion.div>

          {/* ستون خط زمانی رزومه (Timeline) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-8"
          >
            <h3 className="text-lg font-extrabold text-slate-900 mb-6">
              خط زمانی سوابق اجرایی و مدیریتی
            </h3>

            <div className="relative border-r-2 border-amber-500/40 pr-6 space-y-8">
              {RESUME_TIMELINE.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* نقطه روی تایم‌لاین */}
                  <span className="absolute -right-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-amber-500 ring-4 ring-white" />

                  <span className="inline-block px-3 py-1 rounded-lg bg-slate-900 text-amber-400 text-xs font-bold mb-2">
                    {item.period}
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h4>
                  <div className="text-xs sm:text-sm font-semibold text-amber-700 mt-0.5">
                    {item.organization}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}