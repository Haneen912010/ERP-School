"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export interface TuitionRecord {
  receiptId: string;
  studentName: string;
  grade: string;
  total: number;
  paid: number;
  date: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (rec: TuitionRecord) => void;
}

export default function AddPaymentModal({ isOpen, onClose, onAdd }: Props) {
  const { isDark, lang } = useApp();
  const [studentName, setStudentName] = useState("");
  const [grade, setGrade] = useState("الصف الأول الثانوي");
  const [total, setTotal] = useState("15000");
  const [paid, setPaid] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      receiptId: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName, grade, total: Number(total), paid: Number(paid),
      date: new Date().toISOString().split("T")[0],
    });
    setStudentName(""); setPaid("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">{lang === "ar" ? "تسجيل دفعة سداد قسط" : "Record Tuition Payment"}</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required value={studentName} onChange={(e) => setStudentName(e.target.value)}
            placeholder={lang === "ar" ? "اسم الطالب" : "Student Name"} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <input type="text" required value={grade} onChange={(e) => setGrade(e.target.value)}
            placeholder={lang === "ar" ? "الصف الدراسي" : "Grade"} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" required value={total} onChange={(e) => setTotal(e.target.value)}
              placeholder={lang === "ar" ? "إجمالي القسط" : "Total Fee"} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            <input type="number" required value={paid} onChange={(e) => setPaid(e.target.value)}
              placeholder={lang === "ar" ? "المبلغ المدفوع الآن" : "Amount Paid"} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          </div>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "حفظ وإصدار إيصال" : "Save & Issue Receipt"}
          </button>
        </form>
      </div>
    </div>
  );
}
