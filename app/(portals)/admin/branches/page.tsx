"use client";
import React, { useState } from "react";
import { Building2, Plus, Users, UserCheck } from "lucide-react";
import { useApp } from "../../../../context/AppContext";
import AddBranchModal from "../../../../components/branches/AddBranchModal";
import { localizeText } from "../../../../utils/localize";

export default function BranchesPage() {
  const { isDark, lang } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [branches, setBranches] = useState([
    { id: 1, name: "فرع القاهرة الرئيسي", manager: "د. محمود سامي", students: 620, revenue: "1,500,000 ج.م" },
    { id: 2, name: "فرع الجيزة للغات", manager: "أ. هالة عبد العزيز", students: 450, revenue: "1,100,000 ج.م" },
    { id: 3, name: "فرع الإسكندرية الدولي", manager: "د. عمر الشاذلي", students: 380, revenue: "900,000 ج.م" },
  ]);

  const handleAddBranch = (newBranch: { name: string; manager: string; students: number; revenue: string }) => {
    setBranches([...branches, { id: Date.now(), ...newBranch }]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">{lang === "ar" ? "إدارة فروع المؤسسة" : "Institution Branches"}</h1>
          <p className="text-xs text-zinc-500 mt-1">{lang === "ar" ? "مراقبة أداء جميع الفروع والمديرين" : "Monitor all branches performance"}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold self-start">
          <Plus className="w-4 h-4" />
          <span>{lang === "ar" ? "إضافة فرع جديد" : "Add Branch"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {branches.map((branch) => (
          <div key={branch.id} className={`p-6 rounded-2xl border transition-all hover:border-emerald-500/50 space-y-4 ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl"><Building2 className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-base">{localizeText(branch.name, lang)}</h3>
                <span className="text-xs text-emerald-500 font-semibold">{lang === "ar" ? "نشط الآن" : "Active"}</span>
              </div>
            </div>
            <div className="space-y-2 text-xs text-zinc-500 pt-2 border-t border-zinc-800/30">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><UserCheck className="w-4 h-4" />{lang === "ar" ? "المدير:" : "Manager:"}</span>
                <span className="font-bold text-zinc-300 dark:text-zinc-200">{localizeText(branch.manager, lang)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{lang === "ar" ? "الطلاب:" : "Students:"}</span>
                <span className="font-bold text-emerald-500">{branch.students}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddBranchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddBranch} />
    </div>
  );
}
