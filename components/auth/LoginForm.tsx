"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, ArrowLeft, AlertCircle } from "lucide-react";
import { UserRole } from "../../types/auth";
import { ROLES } from "../../constants/roles";
import { STUDENTS_DB, TEACHERS_DB } from "../../constants/schoolUsers";
import { useApp } from "../../context/AppContext";

export default function LoginForm({ selectedRole }: { selectedRole: UserRole }) {
  const router = useRouter();
  const { isDark, lang } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const currentRoleInfo = ROLES.find((r) => r.id === selectedRole);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const cleanName = nameInput.trim();

    if (selectedRole === "student") {
      const st = STUDENTS_DB.find(
        (s) => s.username.toLowerCase() === cleanName.toLowerCase() && s.password === password
      );
      if (!st) {
        setIsSubmitting(false);
        return setErrorMsg(lang === "ar" ? "اسم الطالب أو كلمة المرور غير صحيحة!" : "Invalid student credentials!");
      }
      localStorage.setItem("erp_user_student", st.username);
    } else if (selectedRole === "parent") {
      const child = STUDENTS_DB.find((s) => s.password === password);
      if (!child) {
        setIsSubmitting(false);
        return setErrorMsg(lang === "ar" ? "كلمة مرور الطالب غير صحيحة!" : "Invalid student password!");
      }
      localStorage.setItem("erp_user_parent", cleanName || (lang === "ar" ? "ولي الأمر" : "Parent"));
      localStorage.setItem("erp_parent_child", child.username);
    } else if (selectedRole === "teacher") {
      const tch = TEACHERS_DB.find((t) => t.username === cleanName && t.password === password);
      if (!tch) {
        setIsSubmitting(false);
        return setErrorMsg(lang === "ar" ? "اسم المعلم أو كلمة المرور غير صحيحة!" : "Invalid teacher credentials!");
      }
      localStorage.setItem("erp_user_teacher", tch.username);
    } else if (selectedRole === "admin") {
      if (password !== "admin123") {
        setIsSubmitting(false);
        return setErrorMsg(lang === "ar" ? "كلمة مرور الإدارة العليا غير صحيحة!" : "Invalid Admin password!");
      }
      localStorage.setItem("erp_user_admin", cleanName || (lang === "ar" ? "المدير العام" : "General Manager"));
    } else if (selectedRole === "staff") {
      if (password !== "staff123") {
        setIsSubmitting(false);
        return setErrorMsg(lang === "ar" ? "كلمة مرور الشؤون والكنترول غير صحيحة!" : "Invalid Staff password!");
      }
      localStorage.setItem("erp_user_staff", cleanName || (lang === "ar" ? "مسؤول الشؤون" : "Staff Officer"));
    }

    setErrorMsg("");
    setNameInput("");
    setPassword("");
    if (currentRoleInfo) {
      router.replace(currentRoleInfo.redirectPath);
      window.setTimeout(() => {
        if (window.location.pathname === "/" || window.location.pathname === "") {
          window.location.assign(currentRoleInfo.redirectPath);
        }
      }, 250);
    }
  };

  return (
    <div className={`md:col-span-7 p-8 md:p-12 flex flex-col justify-center ${isDark ? "bg-zinc-900" : "bg-white"}`}>
      <div className="mb-6">
        <span className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 rounded-full text-xs font-bold mb-3">
          {lang === "ar" ? `بوابة ${currentRoleInfo?.titleAr}` : `${currentRoleInfo?.titleEn} Portal`}
        </span>
        <h2 className={`text-2xl font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
          {lang === "ar" ? "تسجيل الدخول للنظام" : "Sign in to System"}
        </h2>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
        <div>
          <label className={`block text-sm font-semibold mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
            {lang === "ar" ? "اسم المستخدم" : "Username"}
          </label>
          <div className="relative">
            <User className="w-5 h-5 text-zinc-500 absolute right-3.5 rtl:right-3.5 ltr:left-3.5 top-3" />
            <input
              type="text"
              required
              autoComplete="off"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={
                selectedRole === "parent"
                  ? lang === "ar"
                    ? "اكتب اسمك الشخصي (مثال: محمد)"
                    : "Your Name (e.g. Mohammed)"
                  : selectedRole === "teacher"
                    ? lang === "ar"
                      ? "مثال: علي فؤاد"
                      : "Example: Ali Fouad"
                    : lang === "ar"
                      ? "مثال: حنين"
                      : "Example: Haneen"
              }
              className="w-full pr-11 pl-11 py-2.5 bg-white text-black placeholder:text-zinc-400 font-semibold border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
            {lang === "ar" ? "كلمة المرور" : "Password"}
          </label>
          <div className="relative">
            <Lock className="w-5 h-5 text-zinc-500 absolute right-3.5 rtl:right-3.5 ltr:left-3.5 top-3" />
            <input
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pr-11 pl-11 py-2.5 bg-white text-black placeholder:text-zinc-400 font-semibold border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{isSubmitting ? (lang === "ar" ? "جارٍ الدخول..." : "Signing in...") : (lang === "ar" ? "دخول إلى النظام" : "Login to System")}</span>
          <ArrowLeft className="w-5 h-5 ltr:rotate-180" />
        </button>
      </form>
    </div>
  );
}
