"use client";
import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";

export default function IncomePieChart() {
  const { isDark, lang, t } = useApp();

  const data = [
    { name: lang === "ar" ? "المصروفات الدراسية" : "Tuition Fees", value: 65, amount: "2.27M", color: "#10b981" },
    { name: lang === "ar" ? "اشتراك الباص" : "Bus Subscriptions", value: 18, amount: "630K", color: "#f59e0b" },
    { name: lang === "ar" ? "الكتب والزي" : "Books & Uniform", value: 12, amount: "420K", color: "#8b5cf6" },
    { name: lang === "ar" ? "الأنشطة" : "Activities", value: 5, amount: "175K", color: "#06b6d4" },
  ];

  return (
    <div className={`p-6 rounded-2xl border flex flex-col justify-between h-full ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-base sm:text-lg">
          {lang === "ar" ? "توزيع مصادر الدخل" : "Income Sources"}
        </h3>
        <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">100%</span>
      </div>

      {/* الدائرة المزدوجة مع الرقم في المنتصف */}
      <div className="relative h-52 w-full flex items-center justify-center" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {/* حلقة خارجية ديكورية خفيفة */}
            <Pie data={[{ value: 100 }]} innerRadius={82} outerRadius={86} dataKey="value" stroke="none" isAnimationActive={false}>
              <Cell fill={isDark ? "#27272a" : "#f4f4f5"} />
            </Pie>
            {/* الحلقة الرئيسية المقسمة بحواف دائرية */}
            <Pie data={data} innerRadius={62} outerRadius={78} paddingAngle={6} cornerRadius={8} dataKey="value" stroke="none">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderRadius: "12px", border: "1px solid #10b981" }} />
          </PieChart>
        </ResponsiveContainer>

        {/* النص في منتصف الدائرة */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-zinc-400 font-medium">{lang === "ar" ? "الإجمالي" : "Total"}</span>
          <span className="text-lg font-extrabold text-emerald-500">3.5M</span>
          <span className="text-[10px] text-zinc-500">{t.currency}</span>
        </div>
      </div>

      {/* شرائط النسب المئوية التفاعلية */}
      <div className="space-y-3 mt-3">
        {data.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}
              </span>
              <span className="text-zinc-500">{item.amount} ({item.value}%)</span>
            </div>
            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? "bg-zinc-800" : "bg-stone-100"}`}>
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
