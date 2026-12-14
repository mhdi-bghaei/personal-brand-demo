"use client";

import { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Quote,
  Star,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { TESTIMONIALS, FAQS } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function TestimonialsFaq() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: "rtl",
    loop: true,
    align: "start",
  });

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <>
      {/* بخش اول: نظرات مشتریان */}
      <section id="testimonials" className="py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold">
                تجربه همکاری مشتریان
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                نظر مدیران و بنیان‌گذارانی که اعتماد کردند
              </h2>
            </div>

            {/* دکمه‌های کنترل اسلایدر */}
            <div className="flex items-center gap-2">
              <button
                onClick={scrollPrev}
                aria-label="نظر قبلی"
                className="p-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={scrollNext}
                aria-label="نظر بعدی"
                className="p-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* اسلایدر Embla */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-6">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6"
                >
                  <div className="h-full bg-slate-50 border border-slate-200/80 rounded-3xl p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex gap-1 text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-slate-300" />
                      </div>

                      <p className="text-slate-700 text-sm leading-relaxed mb-6">
                        «{item.quote}»
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center text-sm">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-extrabold text-slate-900 text-sm">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* بخش دوم: سوالات متداول */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>پرسش‌های پرتکرار</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              پاسخ به سوالات رایج درباره مشاوره و دوره‌ها
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-right flex items-center justify-between gap-4 font-extrabold text-slate-900 text-sm sm:text-base hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180 text-amber-600"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}