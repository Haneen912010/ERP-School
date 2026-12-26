"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export interface SystemUser {
  id: number;
  name: string;
  role: string;
  access: string;
  active: boolean;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<SystemUser, "id">, editId?: number) => void;
  editingUser: SystemUser | null;
}

export default function UserRoleModal({ isOpen, onClose, onSave, editingUser }: Props) {
  const { isDark, lang } = useApp();
  const [name, setName] = useState(editingUser?.name || "");
  const [role, setRole] = useState(editingUser?.role || "");
  const [access, setAccess] = useState(editingUser?.access || "Full Access");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, role, access, active: editingUser ? editingUser.active : true }, editingUser?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">
            {editingUser ? (lang === "ar" ? "تعديل صلاحية مستخدم" : "Edit User Role") : (lang === "ar" ? "إضافة مستخدم جديد" : "Add New User")}
          </h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
            placeholder={lang === "ar" ? "اسم الموظف" : "Employee Name"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <input type="text" required value={role} onChange={(e) => setRole(e.target.value)}
            placeholder={lang === "ar" ? "المسمى الوظيفي" : "Job Title"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <select value={access} onChange={(e) => setAccess(e.target.value)}
            className={`w-full p-2.5 rounded-xl border border-zinc-700/40 text-sm ${isDark ? "bg-zinc-800" : "bg-stone-50"}`}>
            <option value="Full Access">Full Access (إدارة كاملة)</option>
            <option value="Finance Only">Finance Only (الحسابات فقط)</option>
            <option value="Exams & Grades">Exams & Grades (الكنترول فقط)</option>
            <option value="Students Affairs">Students Affairs (شؤون الطلاب)</option>
          </select>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "حفظ البيانات" : "Save User"}
          </button>
        </form>
      </div>
    </div>
  );
}
