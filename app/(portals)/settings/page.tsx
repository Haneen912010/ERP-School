"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ArrowRight, User } from "lucide-react";
import { useApp } from "../../../context/AppContext";

export default function SettingsPage() {
  const router = useRouter();
  const { username, setUsername, avatar, setAvatar, isDark } = useApp();
  const [nameInput, setNameInput] = useState(username);

  const handleImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex justify-between items-center"><h1 className="text-xl font-bold">إعدادات الحساب</h1><button onClick={() => router.back()} className="flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-xl border border-zinc-700/40"><ArrowRight className="w-4 h-4" /><span>رجوع</span></button></div>
      <form onSubmit={(e) => { e.preventDefault(); if (nameInput.trim()) setUsername(nameInput.trim()); }} className={`p-6 rounded-2xl border space-y-5 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center overflow-hidden">
            {avatar ? <img src={avatar} alt="Avatar" className="w-full h-full object-cover" /> : <User className="w-8 h-8 text-emerald-500" />}
            <label className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center cursor-pointer"><Camera className="w-5 h-5 text-white" /><input type="file" accept="image/*" onChange={handleImg} className="hidden" /></label>
          </div>
          <p className="text-xs text-zinc-500">اضغط على الدائرة لتغيير صورتك الشخصية</p>
        </div>
        <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
        <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer">حفظ التغييرات</button>
      </form>
    </div>
  );
}
