"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ArrowRight, User, CheckCircle2, Plus, Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../../context/AppContext";

export default function SettingsPage() {
  const router = useRouter();
  const { username, setUsername, avatar, setAvatar, isDark, lang } = useApp();
  const [nameInput, setNameInput] = useState(username);
  const [saved, setSaved] = useState(false);
  const [photoMenuOpen, setPhotoMenuOpen] = useState(false);
  const [photoMessage, setPhotoMessage] = useState("");
  const photoInputRef = useRef<HTMLInputElement>(null);
  const photoInputMode = useRef<"add" | "edit">("add");

  useEffect(() => setNameInput(username), [username]);

  const handleImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result as string);
      setPhotoMenuOpen(false);
      setPhotoMessage(
        photoInputMode.current === "edit"
          ? (lang === "ar" ? "تم تعديل الصورة بنجاح" : "Photo updated successfully")
          : (lang === "ar" ? "تمت إضافة الصورة بنجاح" : "Photo added successfully")
      );
      window.setTimeout(() => setPhotoMessage(""), 3500);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const openPhotoPicker = (mode: "add" | "edit") => {
    photoInputMode.current = mode;
    photoInputRef.current?.click();
  };

  const deletePhoto = () => {
    setAvatar(null);
    setPhotoMenuOpen(false);
    setPhotoMessage(lang === "ar" ? "تم حذف الصورة بنجاح" : "Photo removed successfully");
    window.setTimeout(() => setPhotoMessage(""), 3500);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex justify-between items-center"><h1 className="text-xl font-bold">{lang === "ar" ? "إعدادات الحساب" : "Account Settings"}</h1><button onClick={() => router.back()} className="flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-xl border border-zinc-700/40"><ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" /><span>{lang === "ar" ? "رجوع" : "Back"}</span></button></div>
      {saved && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>{lang === "ar" ? "تم حفظ التغييرات بنجاح" : "Changes saved successfully"}</span>
        </div>
      )}
      {photoMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>{photoMessage}</span>
        </div>
      )}
      <form onSubmit={(e) => {
        e.preventDefault();
        if (nameInput.trim()) setUsername(nameInput.trim());
        setSaved(true);
        window.setTimeout(() => setSaved(false), 3500);
      }} className={`p-6 rounded-2xl border space-y-5 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center">
            {avatar ? <img src={avatar} alt="Avatar" className="w-full h-full object-cover rounded-full" /> : <User className="w-8 h-8 text-emerald-500" />}
            <button
              type="button"
              onClick={() => setPhotoMenuOpen((open) => !open)}
              title={lang === "ar" ? "إدارة الصورة الشخصية" : "Manage Profile Photo"}
              className="absolute inset-0 rounded-full bg-black/0 hover:bg-black/40 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Camera className="w-5 h-5 opacity-0 hover:opacity-100" />
            </button>

            {photoMenuOpen && (
              <div className={`absolute top-full mt-2 w-44 z-30 p-1.5 rounded-xl border shadow-xl ${lang === "ar" ? "right-0" : "left-0"} ${isDark ? "bg-zinc-900 border-zinc-700" : "bg-white border-stone-200"}`}>
                <button type="button" onClick={() => openPhotoPicker("add")} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold hover:bg-emerald-500/10 text-emerald-500">
                  <Plus className="w-4 h-4" /><span>{lang === "ar" ? "إضافة صورة" : "Add Photo"}</span>
                </button>
                {avatar && (
                  <>
                    <button type="button" onClick={() => openPhotoPicker("edit")} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold hover:bg-amber-500/10 text-amber-500">
                      <Pencil className="w-4 h-4" /><span>{lang === "ar" ? "تعديل الصورة" : "Edit Photo"}</span>
                    </button>
                    <button type="button" onClick={deletePhoto} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 text-rose-500">
                      <Trash2 className="w-4 h-4" /><span>{lang === "ar" ? "حذف الصورة" : "Delete Photo"}</span>
                    </button>
                  </>
                )}
              </div>
            )}
            <input ref={photoInputRef} type="file" accept="image/*" onChange={handleImg} className="hidden" />
          </div>
          <p className="text-xs text-zinc-500">{lang === "ar" ? "اضغط على الدائرة لتغيير صورتك الشخصية" : "Click the circle to change your profile picture"}</p>
        </div>
        <label className="block text-xs font-semibold text-zinc-500">{lang === "ar" ? "الاسم المعروض" : "Display Name"}</label>
        <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)} className="w-full p-2.5 rounded-xl border bg-transparent border-zinc-700/40 text-sm" />
        <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer">{lang === "ar" ? "حفظ التغييرات" : "Save Changes"}</button>
      </form>
    </div>
  );
}
