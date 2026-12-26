"use client";
import React from "react";
import { X, Printer, Receipt } from "lucide-react";
import { TuitionRecord } from "./AddPaymentModal";
import { useApp } from "../../context/AppContext";

export default function ReceiptPrintModal({ record, onClose }: { record: TuitionRecord | null; onClose: () => void }) {
  const { isDark, lang, t } = useApp();
  if (!record) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md rounded-2xl p-6 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center mb-4 print:hidden">
          <h3 className="font-bold text-base flex items-center gap-2 text-emerald-500"><Receipt className="w-5 h-5" /><span>{lang === "ar" ? "إيصال سداد رسمي" : "Official Receipt"}</span></h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 rounded-xl border-2 border-dashed border-emerald-500/40 space-y-2.5 text-sm">
          <div className="text-center border-b border-zinc-800/30 pb-2">
            <h4 className="font-extrabold text-emerald-500">المدرسة الذكية التكنولوجية</h4>
            <p className="text-xs font-mono text-zinc-500">{record.receiptId} | {record.date}</p>
          </div>
          <p><span className="text-zinc-500">الطالب:</span> <strong>{record.studentName}</strong></p>
          <p><span className="text-zinc-500">الصف:</span> <strong>{record.grade}</strong></p>
          <p><span className="text-zinc-500">المبلغ المسدد:</span> <strong className="text-emerald-500">{record.paid.toLocaleString()} {t.currency}</strong></p>
          <p><span className="text-zinc-500">المتبقي:</span> <strong className="text-amber-500">{(record.total - record.paid).toLocaleString()} {t.currency}</strong></p>
        </div>
        <button onClick={() => window.print()} className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 print:hidden">
          <Printer className="w-4 h-4" /><span>{lang === "ar" ? "طباعة الإيصال" : "Print Receipt"}</span>
        </button>
      </div>
    </div>
  );
}
