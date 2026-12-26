"use client";
import React, { createContext, useContext, useState } from "react";

export interface TeacherLog {
  id: string;
  name: string;
  subject: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "left";
}

export interface StudentAttendanceItem {
  id: string;
  name: string;
  grade: "الصف الأول الثانوي" | "الصف الثاني الثانوي" | "الصف الثالث الثانوي";
  department: string;
  status: "present" | "absent";
  time: string;
}

export interface AssignmentItem {
  id: string;
  teacherName: string;
  targetGrade: string;
  title: string;
  message: string;
  fileName?: string;
  deadline: string;
  createdAt: string;
}

interface SyncContextType {
  teacherLogs: TeacherLog[];
  recordTeacherAttendance: (name: string, subject: string, type: "in" | "out") => void;
  studentAttendance: StudentAttendanceItem[];
  markStudentPresent: (
    studentName: string,
    grade: "الصف الأول الثانوي" | "الصف الثاني الثانوي" | "الصف الثالث الثانوي",
    department: string
  ) => void;
  assignments: AssignmentItem[];
  sendAssignment: (item: Omit<AssignmentItem, "id" | "createdAt">) => void;
}

const DEFAULT_TEACHERS: TeacherLog[] = [
  { id: "T-1", name: "أ. سارة محمود", subject: "برمجة وحاسبات", checkIn: "07:50 AM", checkOut: "--:--", status: "present" },
  { id: "T-2", name: "م. طارق حسن", subject: "دوائر إلكترونية", checkIn: "08:00 AM", checkOut: "--:--", status: "present" },
];

const DEFAULT_STUDENTS: StudentAttendanceItem[] = [
  { id: "STD-101", name: "أحمد محمد عبد الرحمن", grade: "الصف الثالث الثانوي", department: "حاسبات", status: "absent", time: "--:--" },
  { id: "STD-102", name: "سارة كريم محمود", grade: "الصف الثالث الثانوي", department: "إلكترونيات", status: "present", time: "08:05 AM" },
  { id: "STD-201", name: "يوسف عمر الشاذلي", grade: "الصف الثاني الثانوي", department: "كهرباء", status: "absent", time: "--:--" },
  { id: "STD-301", name: "فاطمة إبراهيم الصاوي", grade: "الصف الأول الثانوي", department: "حاسبات", status: "present", time: "07:55 AM" },
];

const DEFAULT_ASSIGNMENTS: AssignmentItem[] = [
  { id: "ASG-1", teacherName: "م. أحمد علي", targetGrade: "الصف الثالث الثانوي", title: "مشروع المتحكمات الدقيقة", message: "يرجى مراجعة ملف الـ PDF المرفق وحل التمارين", fileName: "Microcontrollers_Lab.pdf", deadline: "2026-12-30 10:00 PM", createdAt: "منذ ساعة" },
];

const SchoolSyncContext = createContext<SyncContextType | undefined>(undefined);

export function SchoolSyncProvider({ children }: { children: React.ReactNode }) {
  const [teacherLogs, setTeacherLogs] = useState<TeacherLog[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("erp_teacher_logs");
      if (saved) return JSON.parse(saved);
    }
    return DEFAULT_TEACHERS;
  });

  const [studentAttendance, setStudentAttendance] = useState<StudentAttendanceItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("erp_student_att");
      if (saved) return JSON.parse(saved);
    }
    return DEFAULT_STUDENTS;
  });

  const [assignments, setAssignments] = useState<AssignmentItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("erp_assignments");
      if (saved) return JSON.parse(saved);
    }
    return DEFAULT_ASSIGNMENTS;
  });

  const recordTeacherAttendance = (name: string, subject: string, type: "in" | "out") => {
    const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setTeacherLogs((prev) => {
      const exists = prev.find((t) => t.name === name);
      let updated: TeacherLog[];
      if (type === "in") {
        updated = exists
          ? prev.map((t) => (t.name === name ? { ...t, subject, checkIn: now, checkOut: "--:--", status: "present" } : t))
          : [{ id: `T-${Date.now()}`, name, subject, checkIn: now, checkOut: "--:--", status: "present" }, ...prev];
      } else {
        updated = exists
          ? prev.map((t) => (t.name === name ? { ...t, checkOut: now, status: "left" } : t))
          : [{ id: `T-${Date.now()}`, name, subject, checkIn: "--:--", checkOut: now, status: "left" }, ...prev];
      }
      localStorage.setItem("erp_teacher_logs", JSON.stringify(updated));
      return updated;
    });
  };

  const markStudentPresent = (
    studentName: string,
    grade: "الصف الأول الثانوي" | "الصف الثاني الثانوي" | "الصف الثالث الثانوي",
    department: string
  ) => {
    const cleanName = studentName.trim() || "طالب جديد";
    const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setStudentAttendance((prev) => {
      const exists = prev.find((s) => s.name.trim() === cleanName);
      const updated = exists
        ? prev.map((s) => (s.name.trim() === cleanName ? { ...s, grade, department, status: "present" as const, time: now } : s))
        : [{ id: `STD-${Math.floor(400 + Math.random() * 500)}`, name: cleanName, grade, department, status: "present" as const, time: now }, ...prev];
      if (typeof window !== "undefined") {
        localStorage.setItem("erp_student_att", JSON.stringify(updated));
      }
      return updated;
    });
  };


  const sendAssignment = (item: Omit<AssignmentItem, "id" | "createdAt">) => {
    setAssignments((prev) => {
      const updated = [{ ...item, id: `ASG-${Date.now()}`, createdAt: "الآن" }, ...prev];
      localStorage.setItem("erp_assignments", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <SchoolSyncContext.Provider value={{ teacherLogs, recordTeacherAttendance, studentAttendance, markStudentPresent, assignments, sendAssignment }}>
      {children}
    </SchoolSyncContext.Provider>
  );
}

export const useSchoolSync = () => {
  const ctx = useContext(SchoolSyncContext);
  if (!ctx) throw new Error("useSchoolSync must be used inside SchoolSyncProvider");
  return ctx;
};
