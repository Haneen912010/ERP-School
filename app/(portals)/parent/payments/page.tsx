"use client";
import React, { useState } from "react";
import { CreditCard, CheckCircle2, Receipt, ShieldCheck } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { localizeText } from "../../../../utils/localize";

export default function ParentPaymentsPage() {
  const { isDark, lang, t } = useApp();
  const [installments, setInstallments] = useState([
    { id: "INST-01", title: "القسط الدراسي الأول - أحمد محمد", amount: 7500, dueDate: "2026-10-01", paid: true },
    { id: "INST-02", title: "القسط الدراسي الثاني - أحمد محمد", amount: 7500, dueDate: "2027-01-15", paid: false },
    { id: "INST-03", title: "القسط الدراسي الثاني - سارة محمد", amount: 6500, dueDate: "2027-01-15", paid: false },
  ]);
  const [successMsg, setSuccessMsg] = useState("");

  const handlePayNow = (id: string, title: string) => {
    setInstallments(installments.map((inst) => (inst.id === id ? { ...inst, paid: true } : inst)));
    setSuccessMsg(lang === "ar" ? `تم سداد (${title}) إلكترونياً بنجاح وإرسال الإيصال!` : `Paid (${title}) successfully!`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{lang === "ar" ? "الأقساط الدراسية والسداد الإلكتروني" : "Tuition & Online Payments"}</h1>
          <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-500" />{lang === "ar" ? "بوابة دفع آمنة ومعتمدة من المدرسة" : "Secured School Payment Gateway"}</p>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /><span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {installments.map((inst) => (
          <div key={inst.id} className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-zinc-500">{inst.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${inst.paid ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                  {inst.paid ? (lang === "ar" ? "مسدد ✓" : "Paid ✓") : (lang === "ar" ? "مستحق الدفع" : "Due")}
                </span>
              </div>
              <h3 className="font-bold text-base">{localizeText(inst.title, lang)}</h3>
              <p className="text-2xl font-extrabold text-emerald-500">{inst.amount.toLocaleString()} <span className="text-xs font-normal">{t.currency}</span></p>
              <p className="text-xs text-zinc-500">{lang === "ar" ? `تاريخ الاستحقاق: ${inst.dueDate}` : `Due Date: ${inst.dueDate}`}</p>
            </div>

            {inst.paid ? (
              <div className="w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-bold flex items-center justify-center gap-1.5">
                <Receipt className="w-4 h-4" /><span>{lang === "ar" ? "تم إصدار الإيصال الإلكتروني" : "E-Receipt Issued"}</span>
              </div>
            ) : (
              <button onClick={() => handlePayNow(inst.id, inst.title)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <CreditCard className="w-4 h-4" /><span>{lang === "ar" ? "ادفع الآن بالبطاقة" : "Pay Now Online"}</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
