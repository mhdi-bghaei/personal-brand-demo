"use client";

import { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/mockData";

export default function TopBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-slate-900 text-amber-50 border-b border-amber-500/20 px-4 py-2.5 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center pl-6">
        <Sparkles className="w-4 h-4 text-amber-400 shrink-0 hidden sm:inline" />
        <a
          href={SITE_CONFIG.topBannerLink}
          className="font-medium hover:text-amber-300 transition-colors"
        >
          {SITE_CONFIG.topBannerText}
        </a>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="بستن اعلان"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}