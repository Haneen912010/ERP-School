"use client";
import React, { useState } from "react";
import { CheckCircle2, XCircle, Filter } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync } from "../../../../context/SchoolSyncContext";
import { localizeText } from "../../../../utils/localize";

export default function TeacherAttendancePage() {
  const { isDark, lang } = useApp();
  const { studentAttendance } = useSchoolSync();
  const [gradeFilter, setGradeFilter] = useState("الكل");
  const filtered = gradeFilter === "الكل" ? studentAttendance : studentAttendance.filter((s) => s.grade === gradeFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl font-bold">{lang === "ar" ? "حضور الطلاب المباشر" : "Live Student Attendance"}</h1>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-500" />
          <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className={`p-2.5 rounded-xl border text-xs font-bold ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <option value="الكل">{lang === "ar" ? "جميع الصفوف" : "All Grades"}</option>
            <option value="الصف الأول الثانوي">{localizeText("الصف الأول الثانوي", lang)}</option>
            <option value="الصف الثاني الثانوي">{localizeText("الصف الثاني الثانوي", lang)}</option>
            <option value="الصف الثالث الثانوي">{localizeText("الصف الثالث الثانوي", lang)}</option>
          </select>
        </div>
      </div>
      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr><th className="py-3 px-4">{lang === "ar" ? "الصف" : "Grade"}</th><th className="py-3 px-4">{lang === "ar" ? "القسم" : "Department"}</th><th className="py-3 px-4">{lang === "ar" ? "الطالب" : "Student"}</th><th className="py-3 px-4">{lang === "ar" ? "الوقت" : "Time"}</th><th className="py-3 px-4">{lang === "ar" ? "الحالة" : "Status"}</th></tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((st) => (
              <tr key={st.id}>
                <td className="py-3.5 px-4 font-bold text-amber-500">{localizeText(st.grade, lang)}</td>
                <td className="py-3.5 px-4 text-zinc-500">{localizeText(st.department, lang)}</td>
                <td className="py-3.5 px-4 font-bold">{localizeText(st.name, lang)}</td>
                <td className="py-3.5 px-4 font-mono text-xs">{st.time}</td>
                <td className="py-3.5 px-4">
                  {st.status === "present" ? <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500"><CheckCircle2 className="w-3.5 h-3.5" />{lang === "ar" ? "حاضر" : "Present"}</span> : <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-500"><XCircle className="w-3.5 h-3.5" />{lang === "ar" ? "غائب" : "Absent"}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
