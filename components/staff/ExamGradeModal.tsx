"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export interface ExamRecord {
  seatNo: string;
  studentName: string;
  arabic: number;
  english: number;
  math: number;
  science: number;
}

interface Props {
  student: ExamRecord | null;
  onClose: () => void;
  onSave: (updated: ExamRecord) => void;
}

export default function ExamGradeModal({ student, onClose, onSave }: Props) {
  const { isDark, lang } = useApp();
  const [arabic, setArabic] = useState(student?.arabic || 0);
  const [english, setEnglish] = useState(student?.english || 0);
  const [math, setMath] = useState(student?.math || 0);
  const [science, setScience] = useState(student?.science || 0);

  if (!student) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...student, arabic: Number(arabic), english: Number(english), math: Number(math), science: Number(science) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-base">{lang === "ar" ? `رصد درجات: ${student.studentName}` : `Edit Grades: ${student.studentName}`}</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "اللغة العربية (100)" : "Arabic (100)"}</label>
              <input type="number" min={0} max={100} required value={arabic} onChange={(e) => setArabic(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "اللغة الإنجليزية (100)" : "English (100)"}</label>
              <input type="number" min={0} max={100} required value={english} onChange={(e) => setEnglish(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "الرياضيات (100)" : "Math (100)"}</label>
              <input type="number" min={0} max={100} required value={math} onChange={(e) => setMath(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "العلوم (100)" : "Science (100)"}</label>
              <input type="number" min={0} max={100} required value={science} onChange={(e) => setScience(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "اعتماد الدرجات في الكنترول" : "Save Grades"}
          </button>
        </form>
      </div>
    </div>
  );
}
