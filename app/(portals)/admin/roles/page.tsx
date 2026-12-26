"use client";
import React, { useState } from "react";
import { ShieldCheck, Plus, Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import UserRoleModal, { SystemUser } from "../../../../components/roles/UserRoleModal";
import { localizeText } from "../../../../utils/localize";

export default function AdminRolesPage() {
  const { isDark, lang } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [users, setUsers] = useState<SystemUser[]>([
    { id: 1, name: "د. محمود سامي", role: "مدير فرع القاهرة", access: "Full Access", active: true },
    { id: 2, name: "أ. طارق حسن", role: "رئيس الكنترول", access: "Exams & Grades", active: true },
    { id: 3, name: "أ. كريم عادل", role: "محاسب أول", access: "Finance Only", active: false },
  ]);

  const handleSaveUser = (userData: Omit<SystemUser, "id">, editId?: number) => {
    if (editId) {
      setUsers(users.map((u) => (u.id === editId ? { ...userData, id: editId } : u)));
    } else {
      setUsers([...users, { ...userData, id: Date.now() }]);
    }
  };

  const handleDelete = (id: number) => setUsers(users.filter((u) => u.id !== id));
  const toggleStatus = (id: number) => setUsers(users.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">{lang === "ar" ? "إدارة الصلاحيات والمستخدمين (RBAC)" : "Roles & Permissions (RBAC)"}</h1>
          <p className="text-xs text-zinc-500 mt-1">{lang === "ar" ? "إضافة وتعديل وحذف مستخدمي النظام" : "Add, edit, and delete system users"}</p>
        </div>
        <button onClick={() => { setEditingUser(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold self-start">
          <Plus className="w-4 h-4" /><span>{lang === "ar" ? "إضافة مستخدم" : "Add User"}</span>
        </button>
      </div>

      <div className={`p-6 rounded-2xl border overflow-x-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200"}`}>
        <table className="w-full text-sm text-right rtl:text-right ltr:text-left">
          <thead className="text-xs text-zinc-500 border-b border-zinc-800/40">
            <tr>
              <th className="py-3 px-4">{lang === "ar" ? "المستخدم" : "User"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "الوظيفة" : "Position"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "الصلاحية" : "Access"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "الحالة" : "Status"}</th>
              <th className="py-3 px-4">{lang === "ar" ? "إجراءات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/30">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-emerald-500/5">
                <td className="py-3.5 px-4 font-bold">{localizeText(user.name, lang)}</td>
                <td className="py-3.5 px-4 text-zinc-500">{localizeText(user.role, lang)}</td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-violet-500/10 text-violet-500">
                    <ShieldCheck className="w-3.5 h-3.5" /> {user.access}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <button onClick={() => toggleStatus(user.id)} className={`px-3 py-1 rounded-full text-xs font-bold ${user.active ? "bg-emerald-500/15 text-emerald-500" : "bg-rose-500/15 text-rose-500"}`}>
                    {user.active ? (lang === "ar" ? "مُفعّل" : "Active") : (lang === "ar" ? "مُعطّل" : "Disabled")}
                  </button>
                </td>
                <td className="py-3.5 px-4 flex items-center gap-2">
                  <button onClick={() => { setEditingUser(user); setIsModalOpen(true); }} className="p-1.5 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(user.id)} className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserRoleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveUser} editingUser={editingUser} />
    </div>
  );
}
