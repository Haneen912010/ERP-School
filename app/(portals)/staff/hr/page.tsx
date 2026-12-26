"use client";
import React, { useState } from "react";
import { Briefcase, Wallet, CheckCircle2, Clock, Search, FileSpreadsheet, Printer, Plus, Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { exportToExcel } from "../../../../utils/exportData";
import PayslipModal, { EmployeeSalary } from "../../../../components/staff/PayslipModal";
import EmployeeModal from "../../../../components/staff/EmployeeModal";
import { localizeText } from "../../../../utils/localize";

export default function StaffHRPage() {
  const { isDark, lang, t } = useApp();
  const [search, setSearch] = useState("");
  const [selectedEmp, setSelectedEmp] = useState<EmployeeSalary | null>(null);
  const [editingEmp, setEditingEmp] = useState<EmployeeSalary | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [staff, setStaff] = useState<EmployeeSalary[]>([
    { id: "EMP-101", name: "أ. سارة محمود", role: "معلمة رياضيات", baseSalary: 8500, bonus: 1200, deductions: 0, paid: true },
    { id: "EMP-102", name: "أ. طارق حسن", role: "رئيس الكنترول", baseSalary: 9500, bonus: 1500, deductions: 200, paid: true },
    { id: "EMP-103", name: "أ. نهى إبراهيم", role: "معلمة لغة إنجليزية", baseSalary: 8000, bonus: 500, deductions: 300, paid: false },
    { id: "EMP-104", name: "أ. كريم عادل", role: "محاسب مالي", baseSalary: 7500, bonus: 800, deductions: 0, paid: false },
  ]);

  // حسابات ديناميكية تتحدث تلقائياً عند الإضافة أو التعديل أو الحذف
  const totalPayroll = staff.reduce((acc, e) => acc + (e.baseSalary + e.bonus - e.deductions), 0);
  const paidStaff = staff.filter((e) => e.paid);
  const totalPaidExpenses = paidStaff.reduce((acc, e) => acc + (e.baseSalary + e.bonus - e.deductions), 0);
  const remainingPayroll = totalPayroll - totalPaidExpenses;

  const filtered = staff.filter((e) => e.name.includes(search) || e.role.includes(search));
  const togglePay = (id: string) => setStaff(staff.map((e) => (e.id === id ? { ...e, paid: !e.paid } : e)));
  const handleDelete = (id: string) => setStaff(staff.filter((e) => e.id !== id));

  const handleSave = (data: Omit<EmployeeSalary, "id">, editId?: string) => {
    if (editId) setStaff(staff.map((e) => (e.id === editId ? { ...data, id: editId } : e)));
    else setStaff([{ ...data, id: `EMP-${Math.floor(105 + Math.random() * 890)}` }, ...staff]);
  };

  const handleExport = () => {
    exportToExcel("Payroll_2026", filtered.map((e) => ({
      [lang === "ar" ? "الكود" : "ID"]: e.id,
      [lang === "ar" ? "الاسم" : "Name"]: localizeText(e.name, lang),
      [lang === "ar" ? "الوظيفة" : "Role"]: localizeText(e.role, lang),
      [lang === "ar" ? "الأساسي" : "Base Salary"]: e.baseSalary,
      [lang === "ar" ? "الحوافز" : "Bonus"]: e.bonus,
      [lang === "ar" ? "الخصومات" : "Deductions"]: e.deductions,
      [lang === "ar" ? "الصافي" : "Net"]: e.baseSalary + e.bonus - e.deductions,
      [lang === "ar" ? "الحالة" : "Status"]: e.paid
        ? (lang === "ar" ? "تم الصرف" : "Paid")
        : (lang === "ar" ? "قيد الصرف" : "Pending")
    })));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: lang === "ar" ? "إجمالي الموظفين" : "Total Staff", val: `${staff.length} ${lang === "ar" ? "موظف" : "Staff"}`, sub: lang === "ar" ? "مقيدين بالنظام" : "Registered", icon: Briefcase, color: "text-emerald-500 bg-emerald-500/10" },
          { title: lang === "ar" ? "مصروفات الرواتب المنصرفة" : "Disbursed Expenses", val: `${totalPaidExpenses.toLocaleString()} ${t.currency}`, sub: lang === "ar" ? `تم صرف ${paidStaff.length} من ${staff.length} موظف` : `Paid ${paidStaff.length} of ${staff.length}`, icon: CheckCircle2, color: "text-teal-500 bg-teal-500/10" },
          { title: lang === "ar" ? "رواتب متبقية للصرف" : "Pending Payroll", val: `${remainingPayroll.toLocaleString()} ${t.currency}`, sub: lang === "ar" ? `${staff.length - paidStaff.length} موظفين قيد الصرف` : "Pending", icon: Clock, color: "text-amber-500 bg-amber-500/10" },
          { title: lang === "ar" ? "إجمالي مسير الرواتب" : "Total Payroll", val: `${totalPayroll.toLocaleString()} ${t.currency}`, sub: lang === "ar" ? "شامل الحوافز والخصومات" : "Net Total", icon: Wallet, color: "text-violet-500 bg-violet-500/10" },
        ].map((c, i) => (
          <div key={i} className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div className={`p-3 rounded-xl ${c.color}`}><c.icon className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-zinc-500 font-semibold">{c.title}</p>
              <h4 className="text-lg font-bold mt-0.5">{c.val}</h4>
              <span className="text-[11px] text-emerald-500 font-semibold">{c.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "ar" ? "ابحث باسم الموظف أو الوظيفة..." : "Search employee or role..."}
            className={`w-full pr-10 pl-4 py-2.5 rounded-xl border text-sm outline-none ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`} />
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700/40 text-xs sm:text-sm font-bold hover:border-emerald-500 cursor-pointer">
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "تصدير Excel" : "Export Excel"}</span>
          </button>
          <button onClick={() => { setEditingEmp(null); setIsModalOpen(true); }} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer">
            <Plus className="w-4 h-4" /><span>{lang === "ar" ? "إضافة موظف" : "Add Employee"}</span>
          </button>
        </div>
      </div>

      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-3">{lang === "ar" ? "الموظف" : "Employee"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الوظيفة" : "Role"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الأساسي" : "Base"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الحوافز" : "Bonus"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الخصومات" : "Deductions"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "صافي المرتب" : "Net"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "حالة الصرف" : "Status"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "إجراءات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((emp) => {
              const net = emp.baseSalary + emp.bonus - emp.deductions;
              return (
                <tr key={emp.id} className="hover:bg-emerald-500/5">
                  <td className="py-3.5 px-3 font-bold">{localizeText(emp.name, lang)}</td>
                  <td className="py-3.5 px-3 text-zinc-500">{localizeText(emp.role, lang)}</td>
                  <td className="py-3.5 px-3">{emp.baseSalary.toLocaleString()}</td>
                  <td className="py-3.5 px-3 text-emerald-500">+{emp.bonus}</td>
                  <td className="py-3.5 px-3 text-rose-500">-{emp.deductions}</td>
                  <td className="py-3.5 px-3 font-bold text-amber-500">{net.toLocaleString()} {t.currency}</td>
                  <td className="py-3.5 px-3">
                    <button onClick={() => togglePay(emp.id)} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${emp.paid ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />{emp.paid ? (lang === "ar" ? `تم صرف ${net.toLocaleString()}` : "Paid") : (lang === "ar" ? "قيد الصرف" : "Pending")}
                    </button>
                  </td>
                  <td className="py-3.5 px-3 flex items-center gap-1.5">
                    <button onClick={() => setSelectedEmp(emp)} title="طباعة القسيمة" className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"><Printer className="w-4 h-4" /></button>
                    <button onClick={() => { setEditingEmp(emp); setIsModalOpen(true); }} title="تعديل" className="p-1.5 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(emp.id)} title="حذف" className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <PayslipModal emp={selectedEmp} onClose={() => setSelectedEmp(null)} />
      <EmployeeModal key={editingEmp?.id || (isModalOpen ? "new" : "closed")} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} editingEmp={editingEmp} />
    </div>
  );
}
