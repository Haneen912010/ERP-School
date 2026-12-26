"use client";
import React from "react";
import { Trophy, Award } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useApp } from "../../../../context/AppContext";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function StudentResultsPage() {
  const { username, isDark, lang } = useApp();
  const student = STUDENTS_DB.find((s) => s.username.toLowerCase() === username.toLowerCase()) || STUDENTS_DB[0];
  const avg = (student.subjects.reduce((acc, s) => acc + s.score, 0) / student.subjects.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-2xl border flex items-center justify-between ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div><h1 className="text-xl font-bold">{lang === "ar" ? "نتائج ودرجات:" : "Results:"} {localizeText(student.fullName, lang)}</h1><p className="text-xs text-emerald-500 font-bold mt-1">{localizeText(student.department, lang)} • {lang === "ar" ? "المعدل:" : "Average:"} {avg}%</p></div>
        <Trophy className="w-8 h-8 text-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-5 p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <h3 className="font-bold text-base mb-2 flex items-center gap-2"><Award className="w-5 h-5 text-amber-500" /><span>{lang === "ar" ? "رادار التفوق" : "Performance Radar"}</span></h3>
          <div className="h-60 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={student.subjects.map((subject) => ({ ...subject, name: localizeText(subject.name, lang) }))}>
                <PolarGrid stroke={isDark ? "#27272a" : "#e7e5e4"} />
                <PolarAngleAxis dataKey="name" tick={{ fill: "#71717a", fontSize: 11 }} />
                <Radar dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`lg:col-span-7 p-6 rounded-2xl border space-y-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <h3 className="font-bold text-base">{lang === "ar" ? "تفاصيل الدرجات" : "Grade Details"}</h3>
          {student.subjects.map((s, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-sm font-bold"><span>{localizeText(s.name, lang)}</span><span style={{ color: s.color }}>{s.score} / 100</span></div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? "bg-zinc-800" : "bg-stone-100"}`}>
                <div className="h-full rounded-full" style={{ width: `${s.score}%`, backgroundColor: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
