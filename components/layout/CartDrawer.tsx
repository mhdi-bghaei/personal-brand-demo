"use client";

import { useState } from "react";
import { X, Trash2, ShoppingBag, ArrowLeft, CheckCircle2 } from "lucide-react";
import { CourseItem } from "@/types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CourseItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + (item.discountPrice ?? item.price),
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-r border-slate-200 flex flex-col justify-between p-6">
        {/* هدر کشو */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base">سبد خرید و ثبت‌نام</h3>
              <p className="text-xs text-slate-500">
                {items.length.toLocaleString("fa-IR")} مورد انتخاب شده
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* بدنه سبد خرید */}
        <div className="flex-1 overflow-y-auto py-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 px-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-500" />
              <h4 className="font-black text-slate-900 text-lg">
                پیش‌فاکتور با موفقیت ثبت شد!
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                در نسخه نهایی، کاربر در این مرحله به درگاه پرداخت بانکی و پنل کاربری
                هدایت می‌شود.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 text-slate-400">
              <ShoppingBag className="w-12 h-12 text-slate-300" />
              <p className="text-sm font-bold text-slate-600">سبد خرید شما خالی است</p>
              <p className="text-xs text-slate-400 max-w-xs">
                می‌توانید از بخش «پکیج‌ها و دوره‌های آموزشی» موارد دلخواه خود را انتخاب
                کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const finalPrice = item.discountPrice ?? item.price;
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-amber-700">
                        {item.category}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-0.5">
                        {item.title}
                      </h4>
                      <div className="text-xs font-bold text-slate-600 mt-2">
                        {finalPrice.toLocaleString("fa-IR")} تومان
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      title="حذف از سبد"
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* فوتر جمع مبلغ و پرداخت */}
        {items.length > 0 && !checkedOut && (
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 font-medium">مبلغ قابل پرداخت:</span>
              <span className="text-lg font-black text-slate-900">
                {totalAmount.toLocaleString("fa-IR")}{" "}
                <span className="text-xs font-normal text-slate-500">تومان</span>
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ادامه و تکمیل ثبت‌نام (دمو)</span>
              <ArrowLeft className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}