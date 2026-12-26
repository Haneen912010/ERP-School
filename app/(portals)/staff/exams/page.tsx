"use client";
import React, { useState } from "react";
import { FileSpreadsheet, Award, CheckCircle2, AlertTriangle, Hash, Pencil, Printer, Search } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { exportToExcel } from "../../../../utils/exportData";
import ExamGradeModal, { ExamRecord } from "../../../../components/staff/ExamGradeModal";
import ExamReportModal from "../../../../components/staff/ExamReportModal";
import ExamCharts from "../../../../components/staff/ExamCharts";
import { localizeText } from "../../../../utils/localize";

export default function StaffExamsPage() {
  const { isDark, lang } = useApp();
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState<ExamRecord | null>(null);
  const [reportStudent, setReportStudent] = useState<ExamRecord | null>(null);
  const [records, setRecords] = useState<ExamRecord[]>([
    { seatNo: "10501", studentName: "أحمد محمد عبد الرحمن", arabic: 92, english: 88, math: 95, science: 90 },
    { seatNo: "10502", studentName: "سارة كريم محمود", arabic: 85, english: 91, math: 78, science: 84 },
    { seatNo: "10503", studentName: "يوسف عمر الشاذلي", arabic: 62, english: 58, math: 45, science: 52 },
  ]);

  const getGradeLabel = (total: number) => {
    const pct = (total / 400) * 100;
    if (pct >= 85) return { label: lang === "ar" ? "ممتاز" : "Excellent", cls: "bg-emerald-500/15 text-emerald-500" };
    if (pct >= 75) return { label: lang === "ar" ? "جيد جداً" : "Very Good", cls: "bg-teal-500/15 text-teal-500" };
    if (pct >= 50) return { label: lang === "ar" ? "ناجح" : "Passed", cls: "bg-amber-500/15 text-amber-500" };
    return { label: lang === "ar" ? "دور ثانٍ" : "Re-exam", cls: "bg-rose-500/15 text-rose-500" };
  };

  const regenerateSeats = () => {
    const baseSeat = Math.floor(10000 + Math.random() * 80000);
    setRecords(records.map((r, i) => ({ ...r, seatNo: `${baseSeat + i + 1}` })));
  };

  const filtered = records.filter((r) => r.studentName.includes(search) || r.seatNo.includes(search));

  const handleExport = () => {
    exportToExcel("Control_Grades_2026", filtered.map((r) => ({
      "رقم الجلوس": r.seatNo, "اسم الطالب": r.studentName, "عربي": r.arabic,
      "إنجليزي": r.english, "رياضيات": r.math, "علوم": r.science, "المجموع": r.arabic + r.english + r.math + r.science
    })));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: lang === "ar" ? "الطلاب الممتحنين" : "Examined Students", val: "1,450", icon: FileSpreadsheet, color: "text-emerald-500 bg-emerald-500/10" },
          { title: lang === "ar" ? "نسبة النجاح العامة" : "Pass Rate", val: "94.2%", icon: CheckCircle2, color: "text-teal-500 bg-teal-500/10" },
          { title: lang === "ar" ? "طلاب الدور الثاني" : "Re-exam Students", val: "84", icon: AlertTriangle, color: "text-rose-500 bg-rose-500/10" },
          { title: lang === "ar" ? "شهادات معتمدة" : "Certified Results", val: "1,366", icon: Award, color: "text-amber-500 bg-amber-500/10" },
        ].map((c, i) => (
          <div key={i} className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div className={`p-3 rounded-xl ${c.color}`}><c.icon className="w-6 h-6" /></div>
            <div><p className="text-xs text-zinc-500 font-semibold">{c.title}</p><h4 className="text-xl font-bold mt-0.5">{c.val}</h4></div>
          </div>
        ))}
      </div>

      <ExamCharts />

      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "ar" ? "ابحث برقم الجلوس أو اسم الطالب..." : "Search seat number or name..."}
            className={`w-full pr-10 pl-4 py-2.5 rounded-xl border text-sm outline-none ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={regenerateSeats} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700/40 text-xs sm:text-sm font-bold hover:border-amber-500 cursor-pointer">
            <Hash className="w-4 h-4 text-amber-500" /><span>{lang === "ar" ? "توليد أرقام جلوس" : "Generate Seats"}</span>
          </button>
          <button onClick={handleExport} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer">
            <FileSpreadsheet className="w-4 h-4" /><span>{lang === "ar" ? "تصدير شيت الكنترول" : "Export Sheet"}</span>
          </button>
        </div>
      </div>

      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-3">{lang === "ar" ? "رقم الجلوس" : "Seat No"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "اسم الطالب" : "Student"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "عربي" : "Arabic"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "إنجليزي" : "English"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "رياضيات" : "Math"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "علوم" : "Science"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "المجموع" : "Total"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "التقدير" : "Grade"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "إجراءات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((r) => {
              const total = r.arabic + r.english + r.math + r.science;
              const badge = getGradeLabel(total);
              return (
                <tr key={r.seatNo} className="hover:bg-emerald-500/5">
                  <td className="py-3 px-3 font-mono text-xs text-amber-500 font-bold">{r.seatNo}</td>
                  <td className="py-3 px-3 font-bold">{localizeText(r.studentName, lang)}</td>
                  <td className="py-3 px-3">{r.arabic}</td>
                  <td className="py-3 px-3">{r.english}</td>
                  <td className="py-3 px-3">{r.math}</td>
                  <td className="py-3 px-3">{r.science}</td>
                  <td className="py-3 px-3 font-bold text-emerald-500">{total} / 400</td>
                  <td className="py-3 px-3"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${badge.cls}`}>{badge.label}</span></td>
                  <td className="py-3 px-3 flex items-center gap-2">
                    <button onClick={() => setEditingStudent(r)} title="رصد/تعديل الدرجات" className="p-1.5 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => setReportStudent(r)} title="طباعة الشهادة" className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"><Printer className="w-4 h-4" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ExamGradeModal key={editingStudent?.seatNo || "closed"} student={editingStudent} onClose={() => setEditingStudent(null)}
        onSave={(upd) => setRecords(records.map((x) => (x.seatNo === upd.seatNo ? upd : x)))} />
      <ExamReportModal student={reportStudent} onClose={() => setReportStudent(null)} />
    </div>
  );
}
