"use client";
import React from "react";
import { X, Printer, Award } from "lucide-react";
import type { StudentRecord } from "./AddStudentModal";
import { useApp } from "@/context/AppContext";

interface Props {
  student: StudentRecord | null;
  onClose: () => void;
}

export default function StudentCertificateModal({ student, onClose }: Props) {
  const { isDark, lang } = useApp();
  if (!student) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-lg rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4 print:hidden">
          <h3 className="font-bold text-base flex items-center gap-2 text-emerald-500">
            <Award className="w-5 h-5" /><span>{lang === "ar" ? "إفادة قيد طالب رسمية" : "Official Enrollment Certificate"}</span>
          </h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 rounded-xl border-2 border-dashed border-emerald-500/40 text-center space-y-3 my-2">
          <h2 className="text-lg font-extrabold text-emerald-500">مؤسسة المدارس الذكية الدولية</h2>
          <p className="text-xs text-zinc-500">شهادة إثبات قيد للعام الدراسي 2026 / 2027</p>
          <p className="text-sm leading-relaxed pt-2">
            تشهد إدارة شؤون الطلاب بأن الطالب / <span className="font-bold underline">{student.name}</span><br />
            المقيد بالكود التعريفي <span className="font-mono font-bold text-emerald-500">{student.id}</span><br />
            مقيد لدينا بالمدرسة في <span className="font-bold">{student.grade}</span> وحالته الدراسية منتظمة.
          </p>
        </div>

        <button onClick={() => window.print()} className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 print:hidden">
          <Printer className="w-4 h-4" /><span>{lang === "ar" ? "طباعة الشهادة الرسمية" : "Print Certificate"}</span>
        </button>
      </div>
    </div>
  );
}
