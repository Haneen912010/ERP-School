"use client";
import React from "react";
import { School, ShieldCheck, Briefcase, BookOpen, GraduationCap, Users } from "lucide-react";
import { UserRole } from "../../types/auth";
import { ROLES } from "../../constants/roles";
import { useApp } from "../../context/AppContext";

interface Props {
  selectedRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

export default function RoleSelector({ selectedRole, onSelectRole }: Props) {
  const { isDark, lang } = useApp();

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "admin": return <ShieldCheck className="w-5 h-5" />;
      case "staff": return <Briefcase className="w-5 h-5" />;
      case "teacher": return <BookOpen className="w-5 h-5" />;
      case "student": return <GraduationCap className="w-5 h-5" />;
      case "parent": return <Users className="w-5 h-5" />;
    }
  };

  return (
    <div className={`md:col-span-5 p-6 border-l rtl:border-l ltr:border-r flex flex-col justify-between ${isDark ? "bg-zinc-950/60 border-zinc-800" : "bg-stone-50 border-stone-200"}`}>
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-emerald-600 rounded-xl text-white"><School className="w-7 h-7" /></div>
          <div>
            <h1 className={`font-bold text-lg ${isDark ? "text-white" : "text-zinc-900"}`}>{lang === "ar" ? "المدرسة الذكية" : "Smart School"}</h1>
            <p className="text-xs text-emerald-500 font-semibold">Enterprise School ERP</p>
          </div>
        </div>

        <p className="text-xs font-bold text-zinc-500 mb-3">{lang === "ar" ? "اختر بوابة الدخول:" : "Select Portal:"}</p>
        <div className="space-y-2.5">
          {ROLES.map((role) => {
            const isSelected = selectedRole === role.id;
            return (
              <button key={role.id} type="button" onClick={() => onSelectRole(role.id)}
                className={`w-full text-right rtl:text-right ltr:text-left p-3 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                  isSelected ? "bg-emerald-600/15 border-emerald-500 text-emerald-600 dark:text-white" : isDark ? "bg-zinc-900/50 border-zinc-800 text-zinc-400" : "bg-white border-stone-200 text-zinc-600"
                }`}>
                <div className={`p-2 rounded-lg ${isSelected ? "bg-emerald-600 text-white" : isDark ? "bg-zinc-800 text-zinc-400" : "bg-stone-100 text-zinc-500"}`}>
                  {getRoleIcon(role.id)}
                </div>
                <div>
                  <div className="font-bold text-sm">{lang === "ar" ? role.titleAr : role.titleEn}</div>
                  <div className="text-xs opacity-75">{lang === "ar" ? role.descAr : role.descEn}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-zinc-500 text-center mt-6">Enterprise School ERP v1.0</p>
    </div>
  );
}
