"use client";
import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";

export default function TuitionCharts() {
  const { isDark, lang } = useApp();

  const radialData = [{ name: "Collected", value: 75, fill: "#10b981" }];
  const stageData = [
    { stage: lang === "ar" ? "الأول الثانوي" : "Grade 10", paid: 1400, due: 300 },
    { stage: lang === "ar" ? "الثاني الثانوي" : "Grade 11", paid: 950, due: 250 },
    { stage: lang === "ar" ? "الثالث الثانوي" : "Grade 12", paid: 800, due: 500 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className={`lg:col-span-8 p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-4">{lang === "ar" ? "مقارنة التحصيل والمتأخرات حسب الصف (بالألف)" : "Collection by Grade (in K)"}</h3>
        <div className="h-52 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stageData} layout="vertical" barGap={6}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="stage" width={110} tick={{ fill: "#71717a", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderRadius: "10px", border: "1px solid #10b981" }} />
              <Bar dataKey="paid" name={lang === "ar" ? "المحصّل" : "Collected"} fill="#10b981" radius={[0, 6, 6, 0]} barSize={14} />
              <Bar dataKey="due" name={lang === "ar" ? "المتبقي" : "Remaining"} fill="#f59e0b" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col items-center justify-center ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-2 self-start">{lang === "ar" ? "نسبة التحصيل الكلية" : "Collection Rate"}</h3>
        <div className="relative h-44 w-44 flex items-center justify-center" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="72%" outerRadius="100%" data={radialData} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar background={{ fill: isDark ? "#27272a" : "#f4f4f5" }} dataKey="value" cornerRadius={12} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-extrabold text-emerald-500">75%</span>
            <span className="text-xs text-zinc-500">{lang === "ar" ? "تم السداد" : "Paid"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
