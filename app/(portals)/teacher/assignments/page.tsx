"use client";
import React, { useState } from "react";
import { Send, Paperclip, BellRing, FileText } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync } from "../../../../context/SchoolSyncContext";
import { localizeText } from "../../../../utils/localize";

export default function TeacherAssignmentsPage() {
  const { username, isDark, lang } = useApp();
  const { assignments, sendAssignment } = useSchoolSync();
  const [targetGrade, setTargetGrade] = useState("الصف الثالث الثانوي");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [deadline, setDeadline] = useState("");
  const [fileName, setFileName] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendAssignment({ teacherName: username, targetGrade, title, message, fileName: fileName || undefined, deadline });
    setTitle(""); setMessage(""); setFileName(""); setDeadline("");
    setSent(true); setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className={`p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <h3 className="font-bold text-base mb-4 flex items-center gap-2"><BellRing className="w-5 h-5 text-emerald-500" /><span>{lang === "ar" ? "إرسال واجب أو ملفات لصف محدد" : "Send Assignment or Files to a Grade"}</span></h3>
        {sent && <div className="mb-4 p-3 rounded-xl bg-emerald-500/15 text-emerald-500 text-xs font-bold">{lang === "ar" ? `تم الإرسال لطلاب (${localizeText(targetGrade, lang)}) بنجاح ✓` : `Sent successfully to ${localizeText(targetGrade, lang)} students ✓`}</div>}
        <form onSubmit={handleSend} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select value={targetGrade} onChange={(e) => setTargetGrade(e.target.value)} className={`p-2.5 rounded-xl border text-sm font-bold ${isDark ? "bg-zinc-800 border-zinc-700" : "bg-stone-50 border-stone-300"}`}>
              <option value="الصف الأول الثانوي">{localizeText("الصف الأول الثانوي", lang)}</option>
              <option value="الصف الثاني الثانوي">{localizeText("الصف الثاني الثانوي", lang)}</option>
              <option value="الصف الثالث الثانوي">{localizeText("الصف الثالث الثانوي", lang)}</option>
            </select>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={lang === "ar" ? "عنوان الواجب..." : "Assignment title..."} className="p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
            <input type="text" required value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder={lang === "ar" ? "موعد التسليم..." : "Submission deadline..."} className="p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          </div>
          <textarea required rows={2} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={lang === "ar" ? "نص الرسالة..." : "Message text..."} className="w-full p-3 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-emerald-500/50 text-xs font-bold text-emerald-500 cursor-pointer">
              <Paperclip className="w-4 h-4" /><span>{fileName || (lang === "ar" ? "إرفاق PDF أو صورة" : "Attach PDF or image")}</span>
              <input type="file" accept=".pdf,image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} className="hidden" />
            </label>
            <button type="submit" className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer"><Send className="w-4 h-4" /><span>{lang === "ar" ? "إرسال وإشعار" : "Send & Notify"}</span></button>
          </div>
        </form>
      </div>
      <div className="space-y-3">
        {assignments.map((a) => (
          <div key={a.id} className={`p-4 rounded-2xl border flex justify-between items-center ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div><span className="text-xs font-bold text-amber-500">{localizeText(a.targetGrade, lang)}</span><h5 className="font-bold text-sm">{localizeText(a.title, lang)}</h5>{a.fileName && <span className="text-xs text-emerald-500 flex items-center gap-1 mt-1"><FileText className="w-3.5 h-3.5" />{a.fileName}</span>}</div>
            <span className="text-xs text-rose-400 font-bold">{a.deadline}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
