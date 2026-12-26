"use client";
import React, { useState } from "react";
import { FileText, Upload, CheckCircle2, Eye, X } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync, AssignmentItem } from "../../../../context/SchoolSyncContext";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function StudentAssignmentsPage() {
  const { username, isDark, lang } = useApp();
  const { assignments } = useSchoolSync();
  const [submitted, setSubmitted] = useState<string[]>([]);
  const [opened, setOpened] = useState<AssignmentItem | null>(null);

  const student = STUDENTS_DB.find((s) => s.username.toLowerCase() === username.toLowerCase()) || STUDENTS_DB[0];
  const myTasks = assignments.filter((a) => a.targetGrade === student.grade);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">{lang === "ar" ? "واجبات وملفات" : "Assignments & Files"} ({localizeText(student.grade, lang)})</h1>
      <div className="space-y-4">
        {myTasks.map((a) => (
          <div key={a.id} className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div>
              <span className="text-xs font-bold text-emerald-500">{lang === "ar" ? "المرسل:" : "Sent by:"} {localizeText(a.teacherName, lang)}</span>
              <h3 className="font-bold text-base">{localizeText(a.title, lang)}</h3>
              {a.fileName && <span className="inline-flex items-center gap-1 text-xs text-emerald-500 font-bold mt-1"><FileText className="w-3.5 h-3.5" />{a.fileName}</span>}
              <p className="text-xs text-rose-400 font-bold mt-1">{lang === "ar" ? "التسليم:" : "Due:"} {a.deadline}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setOpened(a)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-zinc-700/40 text-xs font-bold cursor-pointer"><Eye className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "فتح الواجب" : "Open Assignment"}</span></button>
              <label className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${submitted.includes(a.id) ? "bg-emerald-500/15 text-emerald-500" : "bg-emerald-600 text-white"}`}>
                {submitted.includes(a.id) ? <><CheckCircle2 className="w-4 h-4" /><span>{lang === "ar" ? "تم التسليم" : "Submitted"}</span></> : <><Upload className="w-4 h-4" /><span>{lang === "ar" ? "تسليم الحل" : "Submit Solution"}</span></>}
                <input type="file" onChange={() => setSubmitted([...submitted, a.id])} className="hidden" />
              </label>
            </div>
          </div>
        ))}
      </div>

      {opened && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-2xl p-6 border space-y-3 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div className="flex justify-between items-center"><h3 className="font-bold text-emerald-500">{localizeText(opened.title, lang)}</h3><button onClick={() => setOpened(null)}><X className="w-5 h-5" /></button></div>
            <p className="text-sm">{localizeText(opened.message, lang)}</p>
            {opened.fileName && <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-bold">{lang === "ar" ? "مرفق:" : "Attachment:"} {opened.fileName}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
