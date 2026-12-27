"use client";
import React from "react";
import { UserCheck, Award, Wallet, CheckCircle2, XCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync } from "../../../../context/SchoolSyncContext";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function ParentDashboardPage() {
  const { isDark, lang } = useApp();
  const { studentAttendance } = useSchoolSync();

  const childUsername = typeof window !== "undefined" ? localStorage.getItem("erp_parent_child") || "Haneen" : "Haneen";
  const child = STUDENTS_DB.find((s) => s.username === childUsername) || STUDENTS_DB[0];
  const liveAtt = studentAttendance.find((s) =>
    s.name === child.fullName ||
    s.name === child.username ||
    s.name.includes(child.fullName.replace(/\s*\([^)]*\)\s*/, "").trim())
  );
  const avg = (child.subjects.reduce((acc, s) => acc + s.score, 0) / child.subjects.length).toFixed(1);
  const remaining = child.fees.total - child.fees.paid;
  const feeData = [
    { name: lang === "ar" ? "المدفوع" : "Paid", value: child.fees.paid, color: "#10b981" },
    { name: lang === "ar" ? "المتبقي" : "Due", value: remaining, color: "#f59e0b" },
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-xl font-bold">{lang === "ar" ? "ملف متابعة الطالب:" : "Student Profile:"} {localizeText(child.fullName, lang)}</h1><p className="text-xs text-emerald-500 font-bold">{localizeText(child.grade, lang)} • {localizeText(child.department, lang)}</p></div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><UserCheck className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-zinc-500">{lang === "ar" ? "الحضور اليوم" : "Today's Attendance"}</p>
            {liveAtt?.status === "present" ? <span className="text-sm font-bold text-emerald-500 flex items-center gap-1 mt-1"><CheckCircle2 className="w-4 h-4" />{lang === "ar" ? "حاضر" : "Present"} ({liveAtt.time})</span> : <span className="text-sm font-bold text-rose-500 flex items-center gap-1 mt-1"><XCircle className="w-4 h-4" />{lang === "ar" ? "غائب" : "Absent"}</span>}
          </div>
        </div>
        <div className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500"><Award className="w-6 h-6" /></div>
          <div><p className="text-xs text-zinc-500">{lang === "ar" ? "المعدل العام" : "Overall Average"}</p><h4 className="text-xl font-bold">{avg}%</h4></div>
        </div>
        <div className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <div className="p-3 rounded-xl bg-violet-500/10 text-violet-500"><Wallet className="w-6 h-6" /></div>
          <div><p className="text-xs text-zinc-500">{lang === "ar" ? "المتبقي من المصروفات" : "Remaining Fees"}</p><h4 className="text-lg font-bold">{remaining.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")} {lang === "ar" ? "ج.م" : "EGP"}</h4></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-8 p-6 rounded-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <h3 className="font-bold text-base mb-4">{lang === "ar" ? "درجات المواد الدراسية" : "Subject Grades"}</h3>
          <div className="h-60 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={child.subjects.map((subject) => ({ ...subject, name: localizeText(subject.name, lang) }))}><XAxis dataKey="name" stroke="#71717a" fontSize={11} /><YAxis domain={[0, 100]} stroke="#71717a" fontSize={11} /><Tooltip /><Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={32}>{child.subjects.map((e, i) => <Cell key={i} fill={e.color} />)}</Bar></BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col items-center justify-between ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          <h3 className="font-bold text-base self-start">{lang === "ar" ? "موقف الأقساط" : "Tuition Status"}</h3>
          <div className="h-44 w-44" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={feeData} innerRadius={48} outerRadius={70} dataKey="value" stroke="none">{feeData.map((f, i) => <Cell key={i} fill={f.color} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full flex justify-between text-xs font-bold"><span className="text-emerald-500">{lang === "ar" ? "مدفوع:" : "Paid:"} {child.fees.paid}</span><span className="text-amber-500">{lang === "ar" ? "متبقي:" : "Due:"} {remaining}</span></div>
        </div>
      </div>
    </div>
  );
}
