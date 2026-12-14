"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, ShoppingCart, Clock, Check, Sparkles } from "lucide-react";
import { COURSES_AND_PACKAGES } from "@/data/mockData";
import { CourseItem } from "@/types";
import { cn } from "@/lib/utils";

interface CoursesSectionProps {
  onAddToCart: (course: CourseItem) => void;
  cartIds: string[];
}

const CATEGORIES = ["همه موارد", "فایل رایگان", "دوره آموزشی", "مشاوره و پکیج"] as const;

export default function CoursesSection({ onAddToCart, cartIds }: CoursesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("همه موارد");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const filteredItems =
    selectedCategory === "همه موارد"
      ? COURSES_AND_PACKAGES
      : COURSES_AND_PACKAGES.filter((item) => item.category === selectedCategory);

  const formatPrice = (price: number) => price.toLocaleString("fa-IR");

  const handleFreeDownload = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <section id="courses" className="py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* هدر و تب‌های فیلتر */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold">
              آکادمی و فروشگاه محصولات آموزشی
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              پکیج‌ها، دوره‌ها و فایل‌های کاربردی
            </h2>
          </div>

          {/* دکمه‌های فیلتر */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer",
                  selectedCategory === cat
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* کارت‌های محصولات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isInCart = cartIds.includes(item.id);
            const isDownloaded = downloadedId === item.id;

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-200/90 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl hover:border-slate-300 transition-all"
              >
                <div>
                  {/* ردیف بالای کارت: دسته‌بندی و بج */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
                      {item.category}
                    </span>

                    {item.badge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-lg",
                          item.isFree
                            ? "bg-emerald-500/10 text-emerald-700"
                            : "bg-amber-500/15 text-amber-800"
                        )}
                      >
                        <Sparkles className="w-3 h-3" />
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {item.duration && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-4">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>{item.duration}</span>
                    </div>
                  )}
                </div>

                {/* بخش قیمت و دکمه خرید/دانلود */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    {item.isFree ? (
                      <span className="text-lg font-black text-emerald-600">رایگان</span>
                    ) : item.discountPrice ? (
                      <div className="flex flex-col">
                        <span className="text-xs text-slate-400 line-through">
                          {formatPrice(item.price)} تومان
                        </span>
                        <span className="text-base font-black text-slate-900">
                          {formatPrice(item.discountPrice)}{" "}
                          <span className="text-xs font-normal text-slate-500">تومان</span>
                        </span>
                      </div>
                    ) : (
                      <span className="text-base font-black text-slate-900">
                        {formatPrice(item.price)}{" "}
                        <span className="text-xs font-normal text-slate-500">تومان</span>
                      </span>
                    )}
                  </div>

                  {item.isFree ? (
                    <button
                      onClick={() => handleFreeDownload(item.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer",
                        isDownloaded
                          ? "bg-emerald-600 text-white"
                          : "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500 hover:text-white"
                      )}
                    >
                      {isDownloaded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>فایل آماده شد!</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>دریافت رایگان</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() => onAddToCart(item)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer",
                        isInCart
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-900 text-white hover:bg-slate-800"
                      )}
                    >
                      {isInCart ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>در سبد خرید</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 text-amber-400" />
                          <span>ثبت‌نام / خرید</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}