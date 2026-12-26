"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";

export default function RevenueChart() {
  const { isDark, lang, t } = useApp();

  const data = [
    { month: lang === "ar" ? "سبتمبر" : "Sep", revenue: 450, expenses: 210 },
    { month: lang === "ar" ? "أكتوبر" : "Oct", revenue: 520, expenses: 230 },
    { month: lang === "ar" ? "نوفمبر" : "Nov", revenue: 480, expenses: 200 },
    { month: lang === "ar" ? "ديسمبر" : "Dec", revenue: 610, expenses: 250 },
    { month: lang === "ar" ? "يناير" : "Jan", revenue: 750, expenses: 280 },
    { month: lang === "ar" ? "فبراير" : "Feb", revenue: 690, expenses: 260 },
  ];

  return (
    <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-base sm:text-lg">{t.chartTitle}</h3>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-semibold">
          {lang === "ar" ? "بالألف جنيه" : "In Thousands"}
        </span>
      </div>
      <div className="h-64 w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#27272a" : "#e7e5e4"} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="#71717a" fontSize={12} />
            <YAxis axisLine={false} tickLine={false} stroke="#71717a" fontSize={12} />
            <Tooltip cursor={{ fill: isDark ? "#27272a" : "#f5f5f4" }} contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderColor: "#10b981", borderRadius: "12px" }} />
            <Bar dataKey="revenue" name={t.revenue} fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={24} />
            <Bar dataKey="expenses" name={lang === "ar" ? "المصروفات" : "Expenses"} fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
