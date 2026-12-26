"use client";
import React from "react";
import { CheckCircle2, LogOut } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useSchoolSync } from "../../context/SchoolSyncContext";
import { localizeText } from "../../utils/localize";

export default function StaffAttendanceTable() {
  const { isDark, lang } = useApp();
  const { teacherLogs } = useSchoolSync();

  return (
    <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-base sm:text-lg">{lang === "ar" ? "سجل حضور وانصراف المعلمين (مباشر)" : "Live Teachers Check-In/Out"}</h3>
        <span className="text-xs font-bold text-emerald-500 animate-pulse">● {lang === "ar" ? "متصل ببوابة المعلمين" : "Live Sync"}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-4">{lang === "ar" ? "اسم المعلم" : "Teacher"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "المادة المسؤول عنها" : "Subject"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "وقت الحضور" : "Check-In"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "وقت الانصراف" : "Check-Out"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "الحالة" : "Status"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {teacherLogs.map((t) => (
              <tr key={t.id} className="hover:bg-emerald-500/5">
                <td className="py-3.5 px-4 font-bold">{localizeText(t.name, lang)}</td>
                <td className="py-3.5 px-4 text-zinc-500">{localizeText(t.subject, lang)}</td>
                <td className="py-3.5 px-4 font-mono text-xs text-emerald-500 font-bold">{t.checkIn}</td>
                <td className="py-3.5 px-4 font-mono text-xs text-amber-500 font-bold">{t.checkOut}</td>
                <td className="py-3.5 px-4">
                  {t.status === "present" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500">
                      <CheckCircle2 className="w-3.5 h-3.5" />{lang === "ar" ? "متواجد بالمدرسة" : "Present"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-500">
                      <LogOut className="w-3.5 h-3.5" />{lang === "ar" ? "تم الانصراف" : "Checked Out"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
