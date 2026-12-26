"use client";
import React, { useState } from "react";
import { BookOpen, Stethoscope, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { localizeText } from "../../utils/localize";

export function LibraryTab() {
  const { isDark, lang } = useApp();
  const [loans, setLoans] = useState([
    { id: "LIB-01", book: "موسوعة العلوم الحديثة", student: "أحمد محمد عبد الرحمن", dueDate: "2027-01-05", returned: false },
    { id: "LIB-02", book: "الأيام - طه حسين", student: "سارة كريم محمود", dueDate: "2026-12-28", returned: true },
  ]);

  return (
    <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
      <h3 className="font-bold text-base mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-emerald-500" />{lang === "ar" ? "سجل استعارة كتب المكتبة" : "Library Book Loans"}</h3>
      <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
        <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
          <tr>
            <th className="py-3 px-3">{lang === "ar" ? "اسم الكتاب" : "Book Title"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "الطالب المستعير" : "Student"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "موعد الإرجاع" : "Due Date"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "الحالة" : "Status"}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/30">
          {loans.map((l) => (
            <tr key={l.id} className="hover:bg-emerald-500/5">
              <td className="py-3 px-3 font-bold">{localizeText(l.book, lang)}</td>
              <td className="py-3 px-3 text-zinc-500">{localizeText(l.student, lang)}</td>
              <td className="py-3 px-3 font-mono text-xs">{l.dueDate}</td>
              <td className="py-3 px-3">
                <button onClick={() => setLoans(loans.map((x) => (x.id === l.id ? { ...x, returned: !x.returned } : x)))}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${l.returned ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />{l.returned ? (lang === "ar" ? "تم الإرجاع" : "Returned") : (lang === "ar" ? "مستعار حالياً" : "Borrowed")}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ClinicTab() {
  const { isDark, lang } = useApp();
  const visits = [
    { id: "CLN-10", student: "يوسف عمر الشاذلي", grade: "الثاني الثانوي", diagnosis: "صداع وإرهاق بسيط", action: "إعطاء مسكن وراحة 30 دقيقة", time: "10:15 AM" },
    { id: "CLN-11", student: "فاطمة إبراهيم الصاوي", grade: "الأول الثانوي", diagnosis: "جرح سطحي باليد", action: "تطهير الجرح وإبلاغ ولي الأمر", time: "11:40 AM" },
  ];

  return (
    <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
      <h3 className="font-bold text-base mb-4 flex items-center gap-2"><Stethoscope className="w-5 h-5 text-rose-500" />{lang === "ar" ? "سجل زيارات العيادة الطبية اليوم" : "Today's Clinic Visits"}</h3>
      <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
        <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
          <tr>
            <th className="py-3 px-3">{lang === "ar" ? "الطالب" : "Student"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "الصف" : "Grade"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "التشخيص" : "Diagnosis"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "الإجراء الطبي" : "Action Taken"}</th>
            <th className="py-3 px-3">{lang === "ar" ? "الوقت" : "Time"}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/30">
          {visits.map((v) => (
            <tr key={v.id} className="hover:bg-emerald-500/5">
              <td className="py-3 px-3 font-bold">{localizeText(v.student, lang)}</td>
              <td className="py-3 px-3 text-zinc-500">{localizeText(v.grade, lang)}</td>
              <td className="py-3 px-3 text-amber-500 font-semibold">{localizeText(v.diagnosis, lang)}</td>
              <td className="py-3 px-3">{localizeText(v.action, lang)}</td>
              <td className="py-3 px-3 font-mono text-xs">{v.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
