"use client";
import React from "react";
import { ArrowUpRight, ArrowDownLeft, Landmark, FileSpreadsheet, FileText } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../../../utils/exportData";

export default function AdminFinancePage() {
  const { isDark, lang, t } = useApp();

  const transactions = [
    { id: "TRX-901", title: lang === "ar" ? "تحصيل أقساط الترم الثاني - فرع القاهرة" : "Term 2 Tuition - Cairo", type: "in", amount: "450,000", date: "2026-12-20" },
    { id: "TRX-902", title: lang === "ar" ? "رواتب المعلمين والإداريين - ديسمبر" : "Staff Salaries - Dec", type: "out", amount: "280,000", date: "2026-12-18" },
    { id: "TRX-903", title: lang === "ar" ? "توريد كتب دراسية وزي مدرسي" : "Books & Uniform Supply", type: "out", amount: "65,000", date: "2026-12-15" },
    { id: "TRX-904", title: lang === "ar" ? "اشتراكات الباص المدرسي" : "Bus Subscriptions", type: "in", amount: "120,000", date: "2026-12-10" },
  ];

  const handleExcelDownload = () => {
    const formattedData = transactions.map((trx) => ({
      [lang === "ar" ? "رقم الحركة" : "ID"]: trx.id,
      [lang === "ar" ? "البيان" : "Description"]: trx.title,
      [lang === "ar" ? "النوع" : "Type"]: lang === "ar"
        ? (trx.type === "in" ? "إيراد" : "مصروف")
        : (trx.type === "in" ? "Income" : "Expense"),
      [lang === "ar" ? "المبلغ (ج.م)" : "Amount (EGP)"]: trx.amount,
      [lang === "ar" ? "التاريخ" : "Date"]: trx.date,
    }));
    exportToExcel("Financial_Report_2026", formattedData);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">{lang === "ar" ? "التقارير المالية والميزانية" : "Financial Reports & Budget"}</h1>
          <p className="text-xs text-zinc-500 mt-1">{lang === "ar" ? "متابعة الخزينة، البنوك، والفواتير الضريبية" : "Track treasury, banks, and tax invoices"}</p>
        </div>

        {/* أزرار التصدير الفعلي */}
        <div className="flex items-center gap-2 self-start print:hidden">
          <button
            type="button"
            onClick={handleExcelDownload}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{lang === "ar" ? "تصدير Excel" : "Export Excel"}</span>
          </button>
          <button
            type="button"
            onClick={exportToPDF}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>{lang === "ar" ? "تصدير PDF" : "Export PDF"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-500"><Landmark className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-zinc-500 font-semibold">{lang === "ar" ? "الرصيد البنكي المتاح" : "Available Bank Balance"}</p>
            <h4 className="text-xl font-bold mt-1">1,850,000 {t.currency}</h4>
          </div>
        </div>
        <div className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <div className="p-3.5 rounded-xl bg-amber-500/10 text-amber-500"><Landmark className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-zinc-500 font-semibold">{lang === "ar" ? "الخزينة النقدية (الكاش)" : "Cash Treasury"}</p>
            <h4 className="text-xl font-bold mt-1">220,000 {t.currency}</h4>
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-4">{lang === "ar" ? "سجل الحركات المالية الأخيرة" : "Recent Transactions"}</h3>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-4">{lang === "ar" ? "رقم الحركة" : "ID"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "البيان" : "Description"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "المبلغ" : "Amount"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "التاريخ" : "Date"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {transactions.map((trx) => (
              <tr key={trx.id} className="hover:bg-emerald-500/5">
                <td className="py-3.5 px-4 font-mono text-xs text-zinc-500">{trx.id}</td>
                <td className="py-3.5 px-4 font-bold">{trx.title}</td>
                <td className={`py-3.5 px-4 font-bold flex items-center gap-1 ${trx.type === "in" ? "text-emerald-500" : "text-rose-500"}`}>
                  {trx.type === "in" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  {trx.amount} {t.currency}
                </td>
                <td className="py-3.5 px-4 text-xs text-zinc-500">{trx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
