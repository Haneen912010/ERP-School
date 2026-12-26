"use client";
import React from "react";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { useApp } from "../../context/AppContext";

export default function PortalsLayout({ children }: { children: React.ReactNode }) {
  const { isDark } = useApp();
  return (
    <div className={`flex min-h-screen ${isDark ? "bg-zinc-950" : "bg-stone-50"}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="p-4 sm:p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
