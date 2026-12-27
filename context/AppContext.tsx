"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TRANSLATIONS } from "../constants/translations";

interface AppContextType {
  username: string;
  setUsername: (name: string) => void;
  avatar: string | null;
  setAvatar: (img: string | null) => void;
  isDark: boolean;
  toggleTheme: () => void;
  lang: "ar" | "en";
  toggleLang: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  t: typeof TRANSLATIONS.ar;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState("admin");
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [, setRefresh] = useState(0);

  useEffect(() => {
    const savedLang = localStorage.getItem("erp_language");
    if (savedLang === "ar" || savedLang === "en") setLang(savedLang);
    setIsDark(localStorage.getItem("erp_theme") !== "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("erp_language", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("erp_theme", isDark ? "dark" : "light");
  }, [isDark]);

  // تحديث البوابة الحالية تلقائياً من الرابط (مع الاحتفاظ بها في صفحة الإعدادات)
  const pathRole = pathname.split("/")[1];
  const currentRole = ["admin", "staff", "teacher", "student", "parent"].includes(pathRole)
    ? pathRole
    : activeRole;

  if (currentRole !== activeRole) setActiveRole(currentRole);

  const username =
    typeof window !== "undefined"
      ? localStorage.getItem(`erp_user_${currentRole}`) || (lang === "ar" ? "مستخدم النظام" : "System User")
      : lang === "ar" ? "مستخدم النظام" : "System User";

  const avatar =
    typeof window !== "undefined" ? localStorage.getItem(`erp_avatar_${currentRole}`) : null;

  const setUsername = (name: string) => {
    localStorage.setItem(`erp_user_${currentRole}`, name);
    setRefresh((n) => n + 1);
  };

  const setAvatar = (img: string | null) => {
    if (img) localStorage.setItem(`erp_avatar_${currentRole}`, img);
    else localStorage.removeItem(`erp_avatar_${currentRole}`);
    setRefresh((n) => n + 1);
  };

  return (
    <AppContext.Provider
      value={{
        username, setUsername, avatar, setAvatar, isDark, toggleTheme: () => setIsDark(!isDark),
        lang, toggleLang: () => {
          const nextLang = lang === "ar" ? "en" : "ar";
          setLang(nextLang);
          localStorage.setItem("erp_language", nextLang);
        },
        isSidebarOpen, setIsSidebarOpen, t: TRANSLATIONS[lang],
      }}
    >
      <div dir={lang === "ar" ? "rtl" : "ltr"} className={isDark ? "dark bg-zinc-950 text-zinc-100 min-h-screen" : "bg-stone-50 text-zinc-900 min-h-screen"}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
