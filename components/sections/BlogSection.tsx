"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/mockData";
import { BlogPost } from "@/types";

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export default function BlogSection({ onSelectPost }: BlogSectionProps) {
  return (
    <section id="blog" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* تیتر بخش */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>یادداشت‌ها و مقالات تخصصی</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              آخرین مطالب آموزشی برندینگ و توسعه کسب‌وکار
            </h2>
          </div>
        </div>

        {/* کارت‌های مقالات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group bg-slate-50 border border-slate-200/90 rounded-3xl p-6 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:border-amber-400/60 transition-all"
            >
              <div>
                {/* هدر کارت */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-4">
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-amber-400 font-bold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {post.readTime}
                  </span>
                </div>

                <h3
                  onClick={() => onSelectPost(post)}
                  className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-3 group-hover:text-amber-700 transition-colors cursor-pointer"
                >
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>

                <button
                  onClick={() => onSelectPost(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors cursor-pointer"
                >
                  <span>مطالعه مقاله</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}