"use client";
import React from "react";
import { X, Printer, Banknote } from "lucide-react";
import { useApp } from "../../context/AppContext";

export interface EmployeeSalary {
  id: string;
  name: string;
  role: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  paid: boolean;
}

export default function PayslipModal({ emp, onClose }: { emp: EmployeeSalary | null; onClose: () => void }) {
  const { isDark, lang, t } = useApp();
  if (!emp) return null;
  const net = emp.baseSalary + emp.bonus - emp.deductions;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4 print:hidden">
          <h3 className="font-bold text-base flex items-center gap-2 text-emerald-500"><Banknote className="w-5 h-5" /><span>{lang === "ar" ? "قسيمة راتب شهرية" : "Monthly Payslip"}</span></h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 rounded-xl border-2 border-dashed border-emerald-500/40 space-y-2 text-sm">
          <h4 className="font-extrabold text-center text-emerald-500 border-b border-zinc-800/30 pb-2">مفردات مرتب - ديسمبر 2026</h4>
          <p><span className="text-zinc-500">الموظف:</span> <strong>{emp.name}</strong> ({emp.role})</p>
          <p><span className="text-zinc-500">الراتب الأساسي:</span> <strong>{emp.baseSalary.toLocaleString()} {t.currency}</strong></p>
          <p><span className="text-zinc-500">الحوافز والبدلات:</span> <strong className="text-emerald-500">+{emp.bonus.toLocaleString()} {t.currency}</strong></p>
          <p><span className="text-zinc-500">الخصومات والغياب:</span> <strong className="text-rose-500">-{emp.deductions.toLocaleString()} {t.currency}</strong></p>
          <div className="pt-2 border-t border-zinc-800/30 flex justify-between font-bold text-base">
            <span>صافي الراتب:</span><span className="text-emerald-500">{net.toLocaleString()} {t.currency}</span>
          </div>
        </div>
        <button onClick={() => window.print()} className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 print:hidden">
          <Printer className="w-4 h-4" /><span>{lang === "ar" ? "طباعة القسيمة" : "Print Payslip"}</span>
        </button>
      </div>
    </div>
  );
}
