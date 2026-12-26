"use client";
import React, { useState } from "react";
import { Package, BookOpen, Stethoscope, AlertTriangle, Plus, Minus } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { LibraryTab, ClinicTab } from "../../../../components/staff/ClinicLibraryTabs";
import { localizeText } from "../../../../utils/localize";

export default function StaffInventoryPage() {
  const { isDark, lang } = useApp();
  const [activeTab, setActiveTab] = useState<"store" | "library" | "clinic">("store");
  const [items, setItems] = useState([
    { id: "INV-01", name: "طقم كتب الترم الثاني - ثانوي", category: "كتب دراسية", qty: 420, min: 100 },
    { id: "INV-02", name: "الزي المدرسي الصيفي (مقاسات مختلفة)", category: "زي مدرسي", qty: 45, min: 80 },
    { id: "INV-03", name: "أقلام سبورة وأدوات مكتبية", category: "مستلزمات فصول", qty: 180, min: 50 },
    { id: "INV-04", name: "أدوات ومحاليل معمل الكيمياء", category: "معامل", qty: 15, min: 25 },
  ]);

  const updateQty = (id: string, delta: number) => {
    setItems(items.map((it) => (it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it)));
  };

  return (
    <div className="space-y-6">
      {/* التبويبات الثلاثة */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "store", label: lang === "ar" ? "المخازن والعهدة" : "Store & Inventory", icon: Package },
          { id: "library", label: lang === "ar" ? "المكتبة والاستعارة" : "School Library", icon: BookOpen },
          { id: "clinic", label: lang === "ar" ? "العيادة الطبية" : "Medical Clinic", icon: Stethoscope },
        ].map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as "store" | "library" | "clinic")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === tab.id ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20" : isDark ? "bg-zinc-900 text-zinc-400 border border-zinc-800" : "bg-white text-zinc-600 border border-stone-200"
            }`}>
            <tab.icon className="w-4 h-4" /><span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "store" && (
        <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <h3 className="font-bold text-base mb-4">{lang === "ar" ? "جرد المخازن والكتب والزي المدرسي" : "Inventory Stock"}</h3>
          <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
            <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
              <tr>
                <th className="py-3 px-3">{lang === "ar" ? "الصنف" : "Item"}</th>
                <th className="py-3 px-3">{lang === "ar" ? "التصنيف" : "Category"}</th>
                <th className="py-3 px-3">{lang === "ar" ? "الكمية المتاحة" : "Available Qty"}</th>
                <th className="py-3 px-3">{lang === "ar" ? "حالة المخزون" : "Stock Status"}</th>
                <th className="py-3 px-3">{lang === "ar" ? "تعديل الرصيد" : "Adjust"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/30">
              {items.map((it) => {
                const isLow = it.qty < it.min;
                return (
                  <tr key={it.id} className="hover:bg-emerald-500/5">
                    <td className="py-3.5 px-3 font-bold">{localizeText(it.name, lang)}</td>
                    <td className="py-3.5 px-3 text-zinc-500">{localizeText(it.category, lang)}</td>
                    <td className="py-3.5 px-3 font-mono font-bold text-emerald-500">{it.qty}</td>
                    <td className="py-3.5 px-3">
                      {isLow ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-500">
                          <AlertTriangle className="w-3.5 h-3.5" />{lang === "ar" ? "نقص في المخزون" : "Low Stock"}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500">{lang === "ar" ? "متوفر بكثرة" : "In Stock"}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 flex items-center gap-2">
                      <button onClick={() => updateQty(it.id, 10)} className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500/20"><Plus className="w-4 h-4" /></button>
                      <button onClick={() => updateQty(it.id, -10)} className="p-1.5 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500/20"><Minus className="w-4 h-4" /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "library" && <LibraryTab />}
      {activeTab === "clinic" && <ClinicTab />}
    </div>
  );
}
