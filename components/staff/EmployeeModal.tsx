"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { EmployeeSalary } from "./PayslipModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (emp: Omit<EmployeeSalary, "id">, editId?: string) => void;
  editingEmp: EmployeeSalary | null;
}

export default function EmployeeModal({ isOpen, onClose, onSave, editingEmp }: Props) {
  const { isDark, lang } = useApp();
  const [name, setName] = useState(editingEmp?.name || "");
  const [role, setRole] = useState(editingEmp?.role || "");
  const [baseSalary, setBaseSalary] = useState(editingEmp?.baseSalary?.toString() || "");
  const [bonus, setBonus] = useState(editingEmp?.bonus?.toString() || "0");
  const [deductions, setDeductions] = useState(editingEmp?.deductions?.toString() || "0");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      {
        name,
        role,
        baseSalary: Number(baseSalary) || 0,
        bonus: Number(bonus) || 0,
        deductions: Number(deductions) || 0,
        paid: editingEmp ? editingEmp.paid : false,
      },
      editingEmp?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">
            {editingEmp ? (lang === "ar" ? "تعديل بيانات وراتب موظف" : "Edit Employee") : (lang === "ar" ? "إضافة موظف جديد" : "Add Employee")}
          </h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
            placeholder={lang === "ar" ? "اسم الموظف" : "Employee Name"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <input type="text" required value={role} onChange={(e) => setRole(e.target.value)}
            placeholder={lang === "ar" ? "المسمى الوظيفي" : "Job Role"}
            className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <div>
            <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "الراتب الأساسي" : "Base Salary"}</label>
            <input type="number" required min={0} value={baseSalary} onChange={(e) => setBaseSalary(e.target.value)}
              className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "الحوافز" : "Bonus"}</label>
              <input type="number" min={0} value={bonus} onChange={(e) => setBonus(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">{lang === "ar" ? "الخصومات" : "Deductions"}</label>
              <input type="number" min={0} value={deductions} onChange={(e) => setDeductions(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            </div>
          </div>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl">
            {lang === "ar" ? "حفظ البيانات" : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
