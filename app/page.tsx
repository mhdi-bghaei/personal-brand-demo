"use client";

import { useState } from "react";
import { X, CheckCircle2, Phone, Calendar, Clock } from "lucide-react";
import TopBanner from "@/components/layout/TopBanner";
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/layout/CartDrawer";
import Hero from "@/components/sections/Hero";
import AboutResume from "@/components/sections/AboutResume";
import Services from "@/components/sections/Services";
import Methodology from "@/components/sections/Methodology";
import CoursesSection from "@/components/sections/CoursesSection";
import BlogSection from "@/components/sections/BlogSection";
import TestimonialsFaq from "@/components/sections/TestimonialsFaq";
import Footer from "@/components/layout/Footer";
import { COURSES_AND_PACKAGES, RESUME_TIMELINE, SITE_CONFIG } from "@/data/mockData";
import { BlogPost, CourseItem } from "@/types";

export default function HomePage() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [cartIds, setCartIds] = useState<string[]>([]);

  const handleToggleCart = (course: CourseItem) => {
    setCartIds((prev) => {
      const exists = prev.includes(course.id);
      if (exists) {
        return prev.filter((id) => id !== course.id);
      } else {
        setCartDrawerOpen(true);
        return [...prev, course.id];
      }
    });
  };

  const cartItems = COURSES_AND_PACKAGES.filter((item) => cartIds.includes(item.id));

  return (
    <div className="min-h-screen flex flex-col">
      <TopBanner />
      <Navbar
        onOpenConsultModal={() => setConsultModalOpen(true)}
        onOpenCart={() => setCartDrawerOpen(true)}
        cartCount={cartIds.length}
      />

      <main className="flex-1">
        <Hero
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onOpenConsultModal={() => setConsultModalOpen(true)}
        />
        <AboutResume onOpenResumeModal={() => setResumeModalOpen(true)} />
        <Services onOpenConsultModal={() => setConsultModalOpen(true)} />
        <Methodology onOpenConsultModal={() => setConsultModalOpen(true)} />
        <CoursesSection onAddToCart={handleToggleCart} cartIds={cartIds} />
        <BlogSection onSelectPost={(post) => setSelectedPost(post)} />
        <TestimonialsFaq />
      </main>

      <Footer onOpenConsultModal={() => setConsultModalOpen(true)} />

      {/* کشوی سبد خرید */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cartItems}
        onRemoveItem={(id) => setCartIds((prev) => prev.filter((item) => item !== id))}
        onClearCart={() => setCartIds([])}
      />

      {/* پنجره مطالعه کامل مقاله */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-lg bg-amber-500/15 text-amber-800 text-xs font-bold">
                  {selectedPost.category}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                  {selectedPost.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedPost.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedPost.readTime}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-sm sm:text-base text-slate-700 leading-loose">
              {selectedPost.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => {
                  setSelectedPost(null);
                  setConsultModalOpen(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                درخواست مشاوره درباره این موضوع
              </button>
            </div>
          </div>
        </div>
      )}

      {/* پنجره بازشوی رزومه کامل */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  رزومه حرفه‌ای {SITE_CONFIG.fullName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{SITE_CONFIG.tagline}</p>
              </div>
              <button
                onClick={() => setResumeModalOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">خلاصه مدیریتی</h4>
                <p>
                  استراتژیست برند و مشاور توسعه کسب‌وکار با سابقه طراحی و اجرای ده‌ها کمپین
                  ملی، کوچینگ مدیران ارشد و تدوین مدل‌های رشد فروش در صنایع رقابتی.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-3">سوابق شغلی و اجرایی</h4>
                <div className="space-y-3">
                  {RESUME_TIMELINE.map((item, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{item.title}</span>
                        <span className="text-xs font-bold text-amber-700">
                          {item.period}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {item.organization}
                      </div>
                      <p className="text-xs text-slate-600 mt-2">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* پنجره بازشوی رزرو مشاوره (دمو) */}
      {consultModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">
                رزرو جلسه مشاوره اختصاصی
              </h3>
              <button
                onClick={() => {
                  setConsultModalOpen(false);
                  setSubmitted(false);
                }}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-extrabold text-slate-900 text-base">
                  درخواست شما با موفقیت ثبت شد
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  همکاران ما جهت هماهنگی زمان جلسه مشاوره ظرف ۲۴ ساعت آینده با شما تماس
                  خواهند گرفت.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="pt-4 space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    نام و نام خانوادگی
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="مثلاً: علی محمدی"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    شماره موبایل (جهت هماهنگی واتس‌اپ یا تماس)
                  </label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    placeholder="0912 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-right focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    حوزه فعالیت کسب‌وکار شما
                  </label>
                  <input
                    type="text"
                    placeholder="مثلاً: کلینیک، فروشگاه آنلاین، تولیدی..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>ثبت درخواست مشاوره</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}