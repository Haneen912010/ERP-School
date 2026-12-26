"use client";
import React, { useState } from "react";
import { Wallet, CheckCircle2, AlertCircle, Users, Search, FileSpreadsheet, Plus, Printer, Trash2 } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { exportToExcel } from "../../../../utils/exportData";
import TuitionCharts from "../../../../components/staff/TuitionCharts";
import AddPaymentModal, { TuitionRecord } from "../../../../components/staff/AddPaymentModal";
import ReceiptPrintModal from "../../../../components/staff/ReceiptPrintModal";
import { localizeText } from "../../../../utils/localize";

export default function StaffFinancePage() {
  const { isDark, lang, t } = useApp();
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [printRec, setPrintRec] = useState<TuitionRecord | null>(null);
  const [records, setRecords] = useState<TuitionRecord[]>([
    { receiptId: "REC-2026-1042", studentName: "أحمد محمد عبد الرحمن", grade: "الصف الأول الثانوي", total: 15000, paid: 15000, date: "2026-12-20" },
    { receiptId: "REC-2026-0985", studentName: "سارة كريم محمود", grade: "الصف الثاني الثانوي", total: 12500, paid: 6250, date: "2026-12-18" },
    { receiptId: "REC-2026-0814", studentName: "يوسف عمر الشاذلي", grade: "الصف الثالث الثانوي", total: 14000, paid: 0, date: "2026-12-15" },
  ]);

  // حسابات تلقائية تتحدث فور إضافة أو حذف أي سجل في الجدول
  const totalDue = records.reduce((sum, r) => sum + r.total, 0);
  const totalCollected = records.reduce((sum, r) => sum + r.paid, 0);
  const totalOverdue = totalDue - totalCollected;
  const fullyPaidCount = records.filter((r) => r.total - r.paid === 0).length;

  const filtered = records.filter((r) =>
    r.studentName.includes(search) ||
    localizeText(r.studentName, lang).toLowerCase().includes(search.toLowerCase()) ||
    r.receiptId.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    exportToExcel("Tuition_Payments_2026", filtered.map((r) => ({
      [lang === "ar" ? "رقم الإيصال" : "Receipt"]: r.receiptId,
      [lang === "ar" ? "اسم الطالب" : "Student"]: localizeText(r.studentName, lang),
      [lang === "ar" ? "الصف" : "Grade"]: localizeText(r.grade, lang),
      [lang === "ar" ? "إجمالي القسط" : "Total"]: r.total,
      [lang === "ar" ? "المدفوع" : "Paid"]: r.paid,
      [lang === "ar" ? "المتبقي" : "Due"]: r.total - r.paid,
      [lang === "ar" ? "الحالة" : "Status"]: r.total - r.paid === 0
        ? (lang === "ar" ? "مسدد بالكامل" : "Paid")
        : r.paid > 0
          ? (lang === "ar" ? "قسط جزئي" : "Partial")
          : (lang === "ar" ? "متأخر" : "Overdue")
    })));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: lang === "ar" ? "إجمالي المستحقات" : "Total Due", val: `${totalDue.toLocaleString()} ${t.currency}`, icon: Wallet, color: "text-emerald-500 bg-emerald-500/10" },
          { title: lang === "ar" ? "المحصّل فعلياً" : "Collected", val: `${totalCollected.toLocaleString()} ${t.currency}`, icon: CheckCircle2, color: "text-teal-500 bg-teal-500/10" },
          { title: lang === "ar" ? "المتأخرات المتبقية" : "Remaining Due", val: `${totalOverdue.toLocaleString()} ${t.currency}`, icon: AlertCircle, color: "text-rose-500 bg-rose-500/10" },
          { title: lang === "ar" ? "الطلاب المسددين بالكامل" : "Fully Paid Students", val: `${fullyPaidCount} / ${records.length}`, icon: Users, color: "text-violet-500 bg-violet-500/10" },
        ].map((c, i) => (
          <div key={i} className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div className={`p-3 rounded-xl ${c.color}`}><c.icon className="w-6 h-6" /></div>
            <div><p className="text-xs text-zinc-500 font-semibold">{c.title}</p><h4 className="text-lg font-bold mt-0.5">{c.val}</h4></div>
          </div>
        ))}
      </div>

      <TuitionCharts />

      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "ar" ? "ابحث باسم الطالب أو رقم الإيصال..." : "Search student or receipt..."}
            className={`w-full pr-10 pl-4 py-2.5 rounded-xl border text-sm outline-none ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`} />
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700/40 text-xs sm:text-sm font-bold hover:border-emerald-500 cursor-pointer">
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "تصدير Excel" : "Export Excel"}</span>
          </button>
          <button onClick={() => setIsAddOpen(true)} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer">
            <Plus className="w-4 h-4" /><span>{lang === "ar" ? "تسجيل دفعة سداد" : "Add Payment"}</span>
          </button>
        </div>
      </div>

      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-3">{lang === "ar" ? "رقم الإيصال" : "Receipt"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "اسم الطالب" : "Student"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الصف" : "Grade"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "إجمالي القسط" : "Total"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "المدفوع" : "Paid"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "المتبقي" : "Due"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "الحالة" : "Status"}</th>
              <th className="py-3 px-3">{lang === "ar" ? "إجراءات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((r) => {
              const due = r.total - r.paid;
              return (
                <tr key={r.receiptId} className="hover:bg-emerald-500/5">
                  <td className="py-3 px-3 font-mono text-xs text-emerald-500 font-bold">{r.receiptId}</td>
                  <td className="py-3 px-3 font-bold">{localizeText(r.studentName, lang)}</td>
                  <td className="py-3 px-3 text-zinc-500">{localizeText(r.grade, lang)}</td>
                  <td className="py-3 px-3">{r.total.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}</td>
                  <td className="py-3 px-3 text-emerald-500 font-bold">{r.paid.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}</td>
                  <td className="py-3 px-3 text-amber-500 font-bold">{due.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${due === 0 ? "bg-emerald-500/15 text-emerald-500" : r.paid > 0 ? "bg-amber-500/15 text-amber-500" : "bg-rose-500/15 text-rose-500"}`}>
                      {due === 0 ? (lang === "ar" ? "مسدد بالكامل" : "Paid") : r.paid > 0 ? (lang === "ar" ? "قسط جزئي" : "Partial") : (lang === "ar" ? "متأخر" : "Overdue")}
                    </span>
                  </td>
                  <td className="py-3 px-3 flex items-center gap-2">
                    <button onClick={() => setPrintRec(r)} title={lang === "ar" ? "طباعة الإيصال" : "Print Receipt"} className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"><Printer className="w-4 h-4" /></button>
                    <button onClick={() => setRecords(records.filter((x) => x.receiptId !== r.receiptId))} title={lang === "ar" ? "حذف السجل" : "Delete Record"} className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AddPaymentModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={(rec) => setRecords([rec, ...records])} />
      <ReceiptPrintModal record={printRec} onClose={() => setPrintRec(null)} />
    </div>
  );
}
