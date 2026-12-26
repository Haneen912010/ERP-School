"use client";
import React from "react";
import { Wallet, Users, Building2, TrendingUp } from "lucide-react";
import RevenueChart from "../../../../components/dashboard/RevenueChart";
import IncomePieChart from "../../../../components/dashboard/IncomePieChart";
import StaffAttendanceTable from "../../../../components/dashboard/StaffAttendanceTable";
import { useApp } from "../../../../context/AppContext";
import { STUDENTS_DB } from "../../../../constants/schoolUsers";

export default function AdminDashboardPage() {
  const { isDark, lang } = useApp();
  const currency = lang === "ar" ? "ج.م" : "EGP";

  const stats = [
    { title: lang === "ar" ? "إجمالي الإيرادات" : "Total Revenue", value: `3,500,000 ${currency}`, icon: Wallet, color: "text-emerald-500 bg-emerald-500/10" },
    { title: lang === "ar" ? "صافي الأرباح" : "Net Profit", value: `2,070,000 ${currency}`, icon: TrendingUp, color: "text-amber-500 bg-amber-500/10" },
    { title: lang === "ar" ? "الطلاب المقيدين" : "Registered Students", value: `${STUDENTS_DB.length} ${lang === "ar" ? "طلاب" : "Students"}`, icon: Users, color: "text-teal-500 bg-teal-500/10" },
    { title: lang === "ar" ? "الأقسام التكنولوجية" : "Tech Departments", value: lang === "ar" ? "3 أقسام" : "3 Depts", icon: Building2, color: "text-violet-500 bg-violet-500/10" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`p-5 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
            <div className={`p-3.5 rounded-xl ${stat.color}`}><stat.icon className="w-6 h-6" /></div>
            <div><p className="text-xs text-zinc-500 font-semibold">{stat.title}</p><h4 className="text-lg font-bold mt-1">{stat.value}</h4></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8"><RevenueChart /></div>
        <div className="lg:col-span-4"><IncomePieChart /></div>
      </div>

      <StaffAttendanceTable />
    </div>
  );
}
