"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { School, LogOut, LayoutDashboard, Building2, Wallet, Shield, Users, CreditCard, FileSpreadsheet, Briefcase, Package, BookOpen, CheckSquare, FileText, Award, Calendar, MonitorPlay, Trophy, HeartHandshake, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { isDark, lang, isSidebarOpen, setIsSidebarOpen } = useApp();
  const portal = pathname.split("/")[1] || "admin";

  const menus: Record<string, { label: string; href: string; icon: React.ElementType }[]> = {
    admin: [
      { label: lang === "ar" ? "نظرة عامة والأرباح" : "Overview & Profits", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: lang === "ar" ? "إدارة الفروع" : "Branches Management", href: "/admin/branches", icon: Building2 },
      { label: lang === "ar" ? "التقارير المالية" : "Financial Reports", href: "/admin/finance", icon: Wallet },
      { label: lang === "ar" ? "الصلاحيات والمستخدمين" : "Roles & Permissions", href: "/admin/roles", icon: Shield },
    ],
    staff: [
      { label: lang === "ar" ? "شؤون الطلاب والقبول" : "Students & Admission", href: "/staff/dashboard", icon: Users },
      { label: lang === "ar" ? "النظام المالي والأقساط" : "Tuition & Finance", href: "/staff/finance", icon: CreditCard },
      { label: lang === "ar" ? "الكنترول والامتحانات" : "Control & Exams", href: "/staff/exams", icon: FileSpreadsheet },
      { label: lang === "ar" ? "الموارد البشرية والرواتب" : "HR & Payroll", href: "/staff/hr", icon: Briefcase },
      { label: lang === "ar" ? "المخازن والمكتبة والعيادة" : "Inventory & Clinic", href: "/staff/inventory", icon: Package },
    ],
    teacher: [
      { label: lang === "ar" ? "الفصول والجدول الدراسي" : "Classes & Schedule", href: "/teacher/dashboard", icon: BookOpen },
      { label: lang === "ar" ? "حضور الطلاب المباشر" : "Student Attendance", href: "/teacher/attendance", icon: CheckSquare },
      { label: lang === "ar" ? "الواجبات والرسائل" : "Assignments", href: "/teacher/assignments", icon: FileText },
      { label: lang === "ar" ? "رصد الدرجات والنسخ" : "Grades & Backup", href: "/teacher/grades", icon: Award },
    ],
    student: [
      { label: lang === "ar" ? "الجدول وتسجيل الحضور" : "Schedule & Check-In", href: "/student/dashboard", icon: Calendar },
      { label: lang === "ar" ? "الواجبات والملفات" : "Assignments", href: "/student/assignments", icon: MonitorPlay },
      { label: lang === "ar" ? "نتائجي ودرجاتي" : "My Results", href: "/student/results", icon: Trophy },
    ],
    parent: [
      { label: lang === "ar" ? "متابعة مستوى الأبناء" : "Child Tracking", href: "/parent/dashboard", icon: HeartHandshake },
      { label: lang === "ar" ? "الأقساط والسداد" : "Tuition & Payments", href: "/parent/payments", icon: CreditCard },
    ],
  };

  const navItems = menus[portal] || menus.admin;

  return (
    <>
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/60 z-30 lg:hidden" />}
      <aside className={`fixed lg:static inset-y-0 z-40 w-64 transition-transform duration-300 flex flex-col justify-between shrink-0 border-l ${
        lang === "ar" ? "right-0" : "left-0"
      } ${isSidebarOpen ? "translate-x-0" : lang === "ar" ? "translate-x-full lg:translate-x-0" : "-translate-x-full lg:translate-x-0"} ${
        isDark ? "bg-zinc-900 border-zinc-800 text-zinc-100" : "bg-white border-stone-200 text-zinc-800"
      }`}>
        <div>
          <div className="p-6 flex items-center justify-between border-b border-zinc-800/40">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-600 rounded-xl text-white"><School className="w-6 h-6" /></div>
              <div>
                <h2 className="font-bold text-base">{lang === "ar" ? "المدرسة الذكية" : "Smart School"}</h2>
                <span className="text-xs text-emerald-500 font-semibold uppercase">{portal}</span>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1 text-zinc-400"><X className="w-5 h-5" /></button>
          </div>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  pathname === item.href ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25" : "hover:bg-emerald-500/10 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600"
                }`}>
                <item.icon className="w-4 h-4 shrink-0" /><span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-zinc-800/40">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-500/10">
            <LogOut className="w-4 h-4" /><span>{lang === "ar" ? "تسجيل الخروج" : "Logout"}</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
