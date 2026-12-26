"use client";
import React, { useState } from "react";
import { Sun, Moon, Globe } from "lucide-react";
import { UserRole } from "../types/auth";
import { useApp } from "../context/AppContext";
import RoleSelector from "../components/auth/RoleSelector";
import LoginForm from "../components/auth/LoginForm";

export default function UnifiedLoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const { isDark, toggleTheme, lang, toggleLang } = useApp();

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden ${isDark ? "bg-zinc-950" : "bg-stone-100"}`}>
      <div className="max-w-4xl w-full flex justify-end gap-2 mb-4 z-10">
        <button onClick={toggleLang} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-200" : "bg-white border-stone-200 text-zinc-700"}`}>
          <Globe className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "EN" : "عربي"}</span>
        </button>
        <button onClick={toggleTheme} className={`p-2 rounded-xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-600" />}
        </button>
      </div>

      <div className={`max-w-4xl w-full rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 z-10 border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <RoleSelector selectedRole={selectedRole} onSelectRole={setSelectedRole} />
        <LoginForm key={selectedRole} selectedRole={selectedRole} />
      </div>
    </div>
  );
}
