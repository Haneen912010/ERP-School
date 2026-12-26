"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useApp } from "../../context/AppContext";

export default function StudentLevelChart() {
  const { isDark, lang } = useApp();

  const data = [
    { grade: lang === "ar" ? "الأول الثانوي" : "Grade 10", avg: 84, pass: 95 },
    { grade: lang === "ar" ? "الثاني الثانوي" : "Grade 11", avg: 79, pass: 92 },
    { grade: lang === "ar" ? "الثالث الثانوي" : "Grade 12", avg: 88, pass: 97 },
  ];

  return (
    <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
      <h3 className="font-bold text-base mb-4">{lang === "ar" ? "تحليل مستوى الطلاب ونسبة النجاح" : "Students Performance & Pass Rate"}</h3>
      <div className="h-56 w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#27272a" : "#e7e5e4"} />
            <XAxis dataKey="grade" stroke="#71717a" fontSize={12} axisLine={false} tickLine={false} />
            <YAxis stroke="#71717a" fontSize={12} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderRadius: "10px", border: "1px solid #10b981" }} />
            <Bar dataKey="avg" name={lang === "ar" ? "متوسط الدرجات %" : "Avg Score %"} fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={26} />
            <Bar dataKey="pass" name={lang === "ar" ? "نسبة النجاح %" : "Pass Rate %"} fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={26} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
