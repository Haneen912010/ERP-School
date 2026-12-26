import { UserRole } from "../types/auth";

export interface RoleOption {
  id: UserRole;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  redirectPath: string;
}

export const ROLES: RoleOption[] = [
  {
    id: "admin",
    titleAr: "الإدارة العليا",
    titleEn: "Super Admin",
    descAr: "مجلس الإدارة ومراقبة الفروع",
    descEn: "Board & Branches Monitoring",
    redirectPath: "/admin/dashboard",
  },
  {
    id: "staff",
    titleAr: "الشؤون والكنترول",
    titleEn: "Staff & Control",
    descAr: "القبول، الحسابات، والكنترول",
    descEn: "Admissions, Finance & Exams",
    redirectPath: "/staff/dashboard",
  },
  {
    id: "teacher",
    titleAr: "بوابة المعلمين",
    titleEn: "Teachers Portal",
    descAr: "الفصول، الحضور، والدرجات",
    descEn: "Classes, Attendance & Grades",
    redirectPath: "/teacher/dashboard",
  },
  {
    id: "student",
    titleAr: "بوابة الطلاب",
    titleEn: "Students Portal",
    descAr: "الجداول، الدروس، والاختبارات",
    descEn: "Schedules, Lessons & Quizzes",
    redirectPath: "/student/dashboard",
  },
  {
    id: "parent",
    titleAr: "ولي الأمر",
    titleEn: "Parents Portal",
    descAr: "متابعة الأبناء، الباص، والأقساط",
    descEn: "Kids Tracking, Bus & Fees",
    redirectPath: "/parent/dashboard",
  },
];
