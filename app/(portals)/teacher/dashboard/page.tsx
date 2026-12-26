"use client";
import React, { useState } from "react";
import { LogIn, LogOut, Calendar, Cpu, CheckCircle2, BookOpen } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync } from "../../../../context/SchoolSyncContext";
import { TEACHERS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function TeacherDashboardPage() {
  const { username, isDark, lang } = useApp();
  const { recordTeacherAttendance } = useSchoolSync();
  const [statusMsg, setStatusMsg] = useState("");
  const teacher = TEACHERS_DB.find((t) => t.username === username) || TEACHERS_DB[0];

  const handleAttendance = (type: "in" | "out") => {
    recordTeacherAttendance(teacher.username, teacher.subject, type);
    const time = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setStatusMsg(lang === "ar"
      ? (type === "in" ? `تم تسجيل حضورك (${localizeText(teacher.username, lang)}) لمادة (${localizeText(teacher.subject, lang)}) الساعة ${time}` : `تم تسجيل انصرافك الساعة ${time}`)
      : (type === "in" ? `Check-in recorded for (${localizeText(teacher.username, lang)}) - ${localizeText(teacher.subject, lang)} at ${time}` : `Check-out recorded at ${time}`));
  };

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><BookOpen className="w-6 h-6" /></div>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">{lang === "ar" ? "مادة:" : "Subject:"} {localizeText(teacher.subject, lang)}</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500">{teacher.grades.map((grade) => localizeText(grade, lang)).join(" • ")}</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">{localizeText(teacher.dept, lang)}</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => handleAttendance("in")} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"><LogIn className="w-4 h-4" /><span>{lang === "ar" ? "تسجيل حضور" : "Check In"}</span></button>
          <button onClick={() => handleAttendance("out")} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"><LogOut className="w-4 h-4" /><span>{lang === "ar" ? "تسجيل انصراف" : "Check Out"}</span></button>
        </div>
      </div>

      {statusMsg && <div className="p-3.5 rounded-xl bg-emerald-500/15 text-emerald-500 text-xs font-bold flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /><span>{statusMsg}</span></div>}

      <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-emerald-500" /><span>{lang === "ar" ? "جدول حصص مادة" : "Subject Schedule"} ({localizeText(teacher.subject, lang)})</span></h3>
        <div className="space-y-3">
          {teacher.grades.map((gr, i) => (
            <div key={i} className={`p-3.5 rounded-xl border flex items-center justify-between ${isDark ? "bg-zinc-950/50 border-zinc-800" : "bg-stone-50 border-stone-200"}`}>
              <div><span className="text-xs font-bold text-amber-500">{lang === "ar" ? `الحصة ${i + 1}` : `Period ${i + 1}`}</span><h4 className="font-bold text-sm mt-0.5">{localizeText(gr, lang)}</h4></div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-500"><Cpu className="w-3.5 h-3.5" />{localizeText(teacher.dept, lang)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
