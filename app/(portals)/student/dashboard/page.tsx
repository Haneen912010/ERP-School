"use client";
import React, { useState } from "react";
import { CheckCircle2, Calendar, Cpu, Bell, GraduationCap } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import { useSchoolSync } from "../../../../context/SchoolSyncContext";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";
import { localizeText } from "../../../../utils/localize";

export default function StudentDashboardPage() {
  const { username, isDark, lang } = useApp();
  const { studentAttendance, markStudentPresent, assignments } = useSchoolSync();
  const [justChecked, setJustChecked] = useState(false);

  const student =
    STUDENTS_DB.find((s) => s.username.toLowerCase() === username.toLowerCase()) || STUDENTS_DB[0];
  const myRecord = studentAttendance.find(
    (s) => s.name === student.username && s.status === "present"
  );
  const isPresent = Boolean(myRecord) || justChecked;
  const myTasks = assignments.filter((a) => a.targetGrade === student.grade);

  const handleCheckIn = () => {
    markStudentPresent(student.username, student.grade, student.deptShort);
    setJustChecked(true);
  };

  return (
    <div className="space-y-6">
      <div
        className={`p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                {localizeText(student.grade, lang)}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                {localizeText(student.department, lang)}
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === "ar" ? "المواد المقررة:" : "Subjects:"}{" "}
              {student.subjects.map((sub) => localizeText(sub.name, lang)).join(" • ")}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCheckIn}
          disabled={isPresent}
          className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
            isPresent ? "bg-emerald-500/15 text-emerald-500" : "bg-emerald-600 text-white"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>
            {isPresent
              ? lang === "ar"
                ? `تم تسجيل حضورك (${myRecord?.time || "الآن"}) ✓`
                : `Checked In (${myRecord?.time || "Now"}) ✓`
              : lang === "ar"
                ? "تسجيل حضوري الآن"
                : "Check In Now"}
          </span>
        </button>
      </div>

      {myTasks.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            <p className="text-xs font-bold">
              {lang === "ar"
                ? `لديك (${myTasks.length}) واجب جديد مرسل لـ ${localizeText(student.grade, lang)}!`
                : `You have ${myTasks.length} new ${myTasks.length === 1 ? "assignment" : "assignments"}!`}
            </p>
          </div>
          <a href="/student/assignments" className="text-xs font-bold text-amber-500 underline">
            {lang === "ar" ? "فتح الواجبات" : "Open Tasks"}
          </a>
        </div>
      )}

      <div
        className={`p-6 rounded-2xl border ${
          isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"
        }`}
      >
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-500" />
          <span>
            {lang === "ar"
              ? `جدول المواد (${localizeText(student.department, lang)})`
              : "My Subjects Schedule"}
          </span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {student.subjects.map((sub, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border flex items-center justify-between ${
                isDark ? "bg-zinc-950/50 border-zinc-800" : "bg-stone-50 border-stone-200"
              }`}
            >
              <div>
                <span className="text-xs font-bold text-emerald-500">
                  {lang === "ar" ? `الحصة ${i + 1}` : `Period ${i + 1}`}
                </span>
                <h4 className="font-bold text-sm mt-0.5">{localizeText(sub.name, lang)}</h4>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-violet-500/15 text-violet-500">
                <Cpu className="w-3.5 h-3.5" />
                {localizeText(student.deptShort, lang)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
