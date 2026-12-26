"use client";
import React from "react";
import { X, FileText, CalendarClock, UserCheck } from "lucide-react";
import { AssignmentItem } from "../../context/SchoolSyncContext";
import { useApp } from "../../context/AppContext";
import { localizeText } from "../../utils/localize";

export default function AssignmentDetailModal({ item, onClose }: { item: AssignmentItem | null; onClose: () => void }) {
  const { isDark, lang } = useApp();
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-lg rounded-2xl p-6 border space-y-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex justify-between items-center border-b border-zinc-800/40 pb-3">
          <h3 className="font-bold text-lg text-emerald-500">{localizeText(item.title, lang)}</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-rose-500"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-zinc-400">
          <span className="flex items-center gap-1"><UserCheck className="w-4 h-4 text-emerald-500" />{localizeText(item.teacherName, lang)}</span>
          <span className="flex items-center gap-1 text-rose-400 font-bold"><CalendarClock className="w-4 h-4" />{item.deadline}</span>
        </div>

        <div className={`p-4 rounded-xl text-sm leading-relaxed ${isDark ? "bg-zinc-950/60" : "bg-stone-50"}`}>
          {localizeText(item.message, lang)}
        </div>

        {item.fileName && (
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold text-emerald-500">
              <FileText className="w-4 h-4" />{item.fileName}
            </span>
            <span className="text-[11px] bg-emerald-600 text-white px-2.5 py-1 rounded-lg font-bold">
              {lang === "ar" ? "ملف مرفق جاهز" : "Attached File"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
