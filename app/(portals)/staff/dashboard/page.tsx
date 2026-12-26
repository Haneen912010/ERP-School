"use client";
import React, { useState } from "react";
import { Users, UserPlus, CheckCircle, FileBadge, Search, FileSpreadsheet, Printer, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { exportToExcel } from "@/utils/exportData";
import AddStudentModal, { StudentRecord } from "@/components/staff/AddStudentModal";
import StudentCertificateModal from "@/components/staff/StudentCertificateModal";
import { localizeText } from "@/utils/localize";


export default function StaffStudentsDashboard() {
  const { isDark, lang } = useApp();
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [certStudent, setCertStudent] = useState<StudentRecord | null>(null);
  const [students, setStudents] = useState<StudentRecord[]>([
    { id: "STD-2026-041", name: "أحمد محمد عبد الرحمن", grade: "الصف الأول الثانوي - فصل أ", status: "accepted", behavior: "ممتاز - 98%" },
    { id: "STD-2026-118", name: "سارة كريم محمود", grade: "الصف الثالث الإعدادي - فصل ب", status: "accepted", behavior: "جيد جداً" },
    { id: "STD-2026-259", name: "يوسف عمر الشاذلي", grade: "الصف الثاني الثانوي - فصل ج", status: "pending", behavior: "ممتاز" },
    { id: "STD-2026-092", name: "فاطمة إبراهيم الصاوي", grade: "الصف الأول الثانوي - فصل ب", status: "accepted", behavior: "ممتاز - 99%" },
  ]);

  const filtered = students.filter((s) => localizeText(s.name, lang).toLowerCase().includes(search.toLowerCase()) || s.name.includes(search) || s.id.toLowerCase().includes(search.toLowerCase()));

  const handleExport = () => {
    exportToExcel("Students_List_2026", filtered.map((s) => ({
      "كود الطالب": s.id, "اسم الطالب": s.name, "الصف والفصل": s.grade,
      "الحالة": s.status === "accepted" ? "مقبول" : "قيد المراجعة", "السلوك": s.behavior
    })));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: lang === "ar" ? "إجمالي الطلاب المقيدين" : "Total Students", val: "1,450", icon: Users, color: "text-emerald-500 bg-emerald-500/10" },
          { title: lang === "ar" ? "طلبات القبول الجديدة" : "New Admissions", val: "48", icon: UserPlus, color: "text-amber-500 bg-amber-500/10" },
          { title: lang === "ar" ? "نسبة الحضور اليوم" : "Today Attendance", val: "96.4%", icon: CheckCircle, color: "text-teal-500 bg-teal-500/10" },
          { title: lang === "ar" ? "شهادات مستخرجة" : "Certificates Issued", val: "120", icon: FileBadge, color: "text-violet-500 bg-violet-500/10" },
        ].map((c, i) => (
          <div key={i} className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
            <div className={`p-3 rounded-xl ${c.color}`}><c.icon className="w-6 h-6" /></div>
            <div><p className="text-xs text-zinc-500 font-semibold">{c.title}</p><h4 className="text-xl font-bold mt-0.5">{c.val}</h4></div>
          </div>
        ))}
      </div>

      {/* شريط الأدوات والبحث */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "ar" ? "ابحث باسم الطالب أو الكود..." : "Search by name or ID..."}
            className={`w-full pr-10 pl-4 py-2.5 rounded-xl border text-sm outline-none ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`} />
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700/40 text-xs sm:text-sm font-bold hover:border-emerald-500">
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "تصدير كشف Excel" : "Export Excel"}</span>
          </button>
          <button onClick={() => setIsAddOpen(true)} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
            <UserPlus className="w-4 h-4" /><span>{lang === "ar" ? "تسجيل طالب جديد" : "New Student"}</span>
          </button>
        </div>
      </div>

      {/* جدول الطلاب */}
      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-4">{lang === "ar" ? "كود الطالب" : "ID"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "اسم الطالب" : "Student Name"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "الصف والفصل" : "Class"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "حالة القبول" : "Status"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "السلوك" : "Behavior"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "إجراءات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {filtered.map((st) => (
              <tr key={st.id} className="hover:bg-emerald-500/5">
                <td className="py-3.5 px-4 font-mono text-xs text-emerald-500 font-bold">{st.id}</td>
                <td className="py-3.5 px-4 font-bold">{localizeText(st.name, lang)}</td>
                <td className="py-3.5 px-4 text-zinc-500">{localizeText(st.grade, lang)}</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${st.status === "accepted" ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                    {st.status === "accepted" ? (lang === "ar" ? "مقبول - مستمر" : "Accepted") : (lang === "ar" ? "قيد المراجعة" : "Pending")}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-xs font-semibold">{localizeText(st.behavior, lang)}</td>
                <td className="py-3.5 px-4 flex items-center gap-2">
                  <button onClick={() => setCertStudent(st)} title="استخراج شهادة قيد" className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"><Printer className="w-4 h-4" /></button>
                  <button onClick={() => setStudents(students.filter((x) => x.id !== st.id))} className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddStudentModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={(newSt) => setStudents([newSt, ...students])} />
      <StudentCertificateModal student={certStudent} onClose={() => setCertStudent(null)} />
    </div>
  );
}
