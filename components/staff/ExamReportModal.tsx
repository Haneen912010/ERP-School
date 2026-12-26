"use client";
import React from "react";
import { X, Printer, Award } from "lucide-react";
import { ExamRecord } from "./ExamGradeModal";
import { useApp } from "../../context/AppContext";

export default function ExamReportModal({ student, onClose }: { student: ExamRecord | null; onClose: () => void }) {
  const { isDark, lang } = useApp();
  if (!student) return null;

  const total = student.arabic + student.english + student.math + student.science;
  const percent = ((total / 400) * 100).toFixed(1);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4 print:hidden">
          <h3 className="font-bold text-base flex items-center gap-2 text-emerald-500"><Award className="w-5 h-5" /><span>{lang === "ar" ? "شهادة بيان درجات" : "Grade Report"}</span></h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-5 rounded-xl border-2 border-dashed border-emerald-500/40 space-y-3 text-sm">
          <div className="text-center border-b border-zinc-800/30 pb-2">
            <h4 className="font-extrabold text-emerald-500">كنترول المدرسة الذكية الدولية</h4>
            <p className="text-xs text-zinc-500">رقم الجلوس: <span className="font-mono font-bold">{student.seatNo}</span></p>
          </div>
          <p className="font-bold text-center text-base">{student.studentName}</p>
          <div className="grid grid-cols-2 gap-2 text-xs bg-emerald-500/5 p-3 rounded-lg">
            <span>العربي: <strong>{student.arabic}/100</strong></span>
            <span>الإنجليزية: <strong>{student.english}/100</strong></span>
            <span>الرياضيات: <strong>{student.math}/100</strong></span>
            <span>العلوم: <strong>{student.science}/100</strong></span>
          </div>
          <div className="flex justify-between items-center pt-2 font-bold">
            <span>المجموع: {total} / 400</span>
            <span className="text-emerald-500">النسبة: {percent}%</span>
          </div>
        </div>

        <button onClick={() => window.print()} className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 print:hidden">
          <Printer className="w-4 h-4" /><span>{lang === "ar" ? "طباعة الشهادة" : "Print Report"}</span>
        </button>
      </div>
    </div>
  );
}
