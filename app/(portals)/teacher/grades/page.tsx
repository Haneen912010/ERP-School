"use client";
import React, { useState } from "react";
import { Filter, DatabaseBackup } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { exportToExcel } from "../../../../utils/exportData";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function TeacherGradesPage() {
  const { isDark, lang } = useApp();
  const [gradeFilter, setGradeFilter] = useState("الصف الثالث الثانوي");
  const [scores, setScores] = useState<Record<string, number>>({ Haneen: 95, Sama: 88, "Mohammed 10": 80, Mohammed: 91 });

  const filtered = STUDENTS_DB.filter((s) => s.grade === gradeFilter);
  const handleBackup = () => exportToExcel(`Backup_${gradeFilter}`, filtered.map((s) => ({ "الطالب": s.fullName, "القسم": s.department, "درجة الشهر": scores[s.username] || 0 })));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-500" />
          <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className={`p-2.5 rounded-xl border text-sm font-bold ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <option value="الصف الأول الثانوي">{localizeText("الصف الأول الثانوي", lang)}</option>
            <option value="الصف الثاني الثانوي">{localizeText("الصف الثاني الثانوي", lang)}</option>
            <option value="الصف الثالث الثانوي">{localizeText("الصف الثالث الثانوي", lang)}</option>
          </select>
        </div>
        <button onClick={handleBackup} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"><DatabaseBackup className="w-4 h-4" /><span>{lang === "ar" ? "نسخة احتياطية للمشرفين (Excel)" : "Admin Backup (Excel)"}</span></button>
      </div>
      <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40"><tr><th className="py-3 px-3">{lang === "ar" ? "الطالب" : "Student"}</th><th className="py-3 px-3">{lang === "ar" ? "القسم" : "Department"}</th><th className="py-3 px-3">{lang === "ar" ? "درجة الشهر (100)" : "Monthly Grade (100)"}</th></tr></thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((st) => (
              <tr key={st.username}>
                <td className="py-3 px-3 font-bold">{localizeText(st.fullName, lang)}</td>
                <td className="py-3 px-3 text-zinc-500">{localizeText(st.department, lang)}</td>
                <td className="py-3 px-3"><input type="number" max={100} min={0} value={scores[st.username] || 0} onChange={(e) => setScores({ ...scores, [st.username]: Number(e.target.value) })} className="w-20 p-1.5 text-center rounded-lg border bg-transparent border-zinc-700 font-bold text-emerald-500" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
