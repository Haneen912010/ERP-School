"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export interface StudentRecord {
  id: string;
  name: string;
  grade: string;
  status: "accepted" | "pending";
  behavior: string;
}

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (student: StudentRecord) => void;
}

export default function AddStudentModal({ isOpen, onClose, onAdd }: AddStudentModalProps) {
  const { isDark, lang } = useApp();
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [status, setStatus] = useState<StudentRecord["status"]>("accepted");

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    onAdd({
      id: `STD-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      grade: grade.trim(),
      status,
      behavior: lang === "ar" ? "جيد جداً" : "Very Good",
    });

    setName("");
    setGrade("");
    setStatus("accepted");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">
            {lang === "ar" ? "تسجيل طالب جديد" : "Register New Student"}
          </h3>
          <button type="button" onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={lang === "ar" ? "اسم الطالب" : "Student Name"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm"
          />
          <input
            type="text"
            required
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            placeholder={lang === "ar" ? "الصف والفصل" : "Grade and Class"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm"
          />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as StudentRecord["status"])}
            className={`w-full p-2.5 rounded-xl border border-zinc-700/40 text-sm ${isDark ? "bg-zinc-800" : "bg-stone-50"}`}
          >
            <option value="accepted">{lang === "ar" ? "مقبول - مستمر" : "Accepted"}</option>
            <option value="pending">{lang === "ar" ? "قيد المراجعة" : "Pending"}</option>
          </select>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "حفظ الطالب" : "Save Student"}
          </button>
        </form>
      </div>
    </div>
  );
}