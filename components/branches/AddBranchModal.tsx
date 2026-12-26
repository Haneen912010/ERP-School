"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";

interface AddBranchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (branch: { name: string; manager: string; students: number; revenue: string }) => void;
}

export default function AddBranchModal({ isOpen, onClose, onAdd }: AddBranchModalProps) {
  const { isDark, lang } = useApp();
  const [name, setName] = useState("");
  const [manager, setManager] = useState("");
  const [students, setStudents] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ name, manager, students: Number(students) || 0, revenue: "0 ج.م" });
    setName(""); setManager(""); setStudents("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">{lang === "ar" ? "إضافة فرع مدرسة جديد" : "Add New Branch"}</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
            placeholder={lang === "ar" ? "اسم الفرع (مثال: فرع التجمع)" : "Branch Name"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <input type="text" required value={manager} onChange={(e) => setManager(e.target.value)}
            placeholder={lang === "ar" ? "مدير الفرع" : "Branch Manager"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <input type="number" required value={students} onChange={(e) => setStudents(e.target.value)}
            placeholder={lang === "ar" ? "عدد الطلاب المستهدف" : "Target Students"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "حفظ الفرع" : "Save Branch"}
          </button>
        </form>
      </div>
    </div>
  );
}
