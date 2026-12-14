"use client";

import { motion } from "framer-motion";
import {
  Award,
  TrendingUp,
  Compass,
  Target,
  Megaphone,
  Users,
  ArrowLeft,
  LucideIcon,
} from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface ServicesProps {
  onOpenConsultModal: () => void;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  TrendingUp,
  Compass,
  Target,
  Megaphone,
  Users,
};

export default function Services({ onOpenConsultModal }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* تیتر بخش */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold">
            حوزه‌های تخصصی و اجرایی
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
            خدمات مشاوره و توسعه کسب‌وکار {SITE_CONFIG.fullName}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            راهکارهای عملی و متناسب با واقعیت‌های بازار برای برندهایی که به دنبال رشد پایدار
            و سودآوری هستند.
          </p>
        </div>

        {/* شبکه کارت‌های خدمات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Award;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={cn(
                  "rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 border",
                  service.highlight
                    ? "bg-slate-900 text-white border-slate-800 shadow-xl shadow-slate-900/10"
                    : "bg-white text-slate-900 border-slate-200/90 hover:border-amber-400/70 hover:shadow-lg"
                )}
              >
                <div>
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center mb-5",
                      service.highlight
                        ? "bg-amber-500 text-slate-950"
                        : "bg-amber-500/10 text-amber-600"
                    )}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold mb-3">
                    {service.title}
                  </h3>

                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      service.highlight ? "text-slate-300" : "text-slate-600"
                    )}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-current/10">
                  <button
                    onClick={onOpenConsultModal}
                    className={cn(
                      "inline-flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer",
                      service.highlight
                        ? "text-amber-400 hover:text-amber-300"
                        : "text-slate-800 hover:text-amber-600"
                    )}
                  >
                    <span>درخواست مشاوره این خدمت</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}