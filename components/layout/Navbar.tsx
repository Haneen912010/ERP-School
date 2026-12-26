"use client";
import React from "react";
import Link from "next/link";
import { UserCircle, Sun, Moon, Globe, Menu } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const { username, avatar, isDark, toggleTheme, lang, toggleLang, setIsSidebarOpen } = useApp();

  return (
    <header className={`h-16 border-b px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md ${isDark ? "bg-zinc-900/90 border-zinc-800" : "bg-white/90 border-stone-200"}`}>
      <div className="flex items-center gap-3">
        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-zinc-700/40"><Menu className="w-5 h-5" /></button>
        <h2 className="text-sm sm:text-lg font-bold text-emerald-500">{lang === "ar" ? `مرحباً، ${username} 👋` : `Welcome, ${username} 👋`}</h2>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-zinc-700/40"><Globe className="w-4 h-4 text-emerald-500" /><span>{lang === "ar" ? "EN" : "عربي"}</span></button>
        <button onClick={toggleTheme} className="p-2 rounded-xl border border-zinc-700/40">{isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-600" />}</button>
        <Link href="/settings" className="w-9 h-9 rounded-full bg-emerald-600/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 overflow-hidden">
          {avatar ? <img src={avatar} alt={username} className="w-full h-full object-cover" /> : <UserCircle className="w-6 h-6" />}
        </Link>
      </div>
    </header>
  );
}
