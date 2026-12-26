"use client";
import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";

export default function ExamCharts() {
  const { isDark, lang } = useApp();

  const radarData = [
    { subject: lang === "ar" ? "اللغة العربية" : "Arabic", avg: 86 },
    { subject: lang === "ar" ? "اللغة الإنجليزية" : "English", avg: 82 },
    { subject: lang === "ar" ? "الرياضيات" : "Math", avg: 78 },
    { subject: lang === "ar" ? "العلوم" : "Science", avg: 84 },
    { subject: lang === "ar" ? "الدراسات" : "Social", avg: 89 },
  ];

  const pieData = [
    { name: lang === "ar" ? "ممتاز" : "Excellent", value: 42, color: "#10b981" },
    { name: lang === "ar" ? "جيد جداً" : "Very Good", value: 33, color: "#06b6d4" },
    { name: lang === "ar" ? "ناجح / جيد" : "Passed", value: 19, color: "#f59e0b" },
    { name: lang === "ar" ? "دور ثانٍ" : "Re-exam", value: 6, color: "#f43f5e" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* الرسم الراداري لمتوسط أداء المواد */}
      <div className={`lg:col-span-7 p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-2">{lang === "ar" ? "تحليل متوسط درجات المواد (رادار الأداء)" : "Subject Performance Radar"}</h3>
        <div className="h-60 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <PolarGrid stroke={isDark ? "#27272a" : "#e7e5e4"} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#71717a", fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name={lang === "ar" ? "متوسط الدرجات" : "Average"} dataKey="avg" stroke="#10b981" strokeWidth={2.5} fill="#10b981" fillOpacity={0.25} />
              <Tooltip contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderRadius: "10px", border: "1px solid #10b981" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* الدائرة لتوزيع التقديرات */}
      <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-2">{lang === "ar" ? "توزيع التقديرات العامة" : "Grades Distribution"}</h3>
        <div className="relative h-48 w-full flex items-center justify-center" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} innerRadius={52} outerRadius={74} paddingAngle={5} cornerRadius={6} dataKey="value" stroke="none">
                {pieData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: isDark ? "#18181b" : "#fff", borderRadius: "10px", border: "none" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xl font-extrabold text-emerald-500">94%</span>
            <span className="text-[11px] text-zinc-500">{lang === "ar" ? "نسبة النجاح" : "Success"}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {pieData.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-zinc-500 truncate">{item.name} ({item.value}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
