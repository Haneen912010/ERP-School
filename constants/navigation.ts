import { UserRole } from "../types/auth";

export interface NavItem {
  label: string;
  href: string;
}

export const PORTAL_NAVIGATION: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "نظرة عامة والأرباح", href: "/admin/dashboard" },
    { label: "إدارة الفروع", href: "/admin/branches" },
    { label: "التقارير المالية", href: "/admin/finance" },
    { label: "الصلاحيات والمستخدمين", href: "/admin/roles" },
  ],
  staff: [
    { label: "شؤون الطلاب والقبول", href: "/staff/dashboard" },
    { label: "النظام المالي والأقساط", href: "/staff/finance" },
    { label: "الكنترول والامتحانات", href: "/staff/exams" },
    { label: "إدارة الأسطول والباصات", href: "/staff/buses" },
    { label: "الموارد البشرية والرواتب", href: "/staff/hr" },
    { label: "المخازن والمكتبة والعيادة", href: "/staff/inventory" },
  ],
  teacher: [
    { label: "الفصول والجدول", href: "/teacher/dashboard" },
    { label: "تسجيل الحضور", href: "/teacher/attendance" },
    { label: "بنك الأسئلة والواجبات", href: "/teacher/assignments" },
    { label: "رصد الدرجات", href: "/teacher/grades" },
  ],
  student: [
    { label: "الجدول والدروس", href: "/student/dashboard" },
    { label: "الاختبارات الإلكترونية", href: "/student/exams" },
    { label: "النتائج والتقديرات", href: "/student/results" },
  ],
  parent: [
    { label: "متابعة الأبناء", href: "/parent/dashboard" },
    { label: "تتبع الباص اللحظي", href: "/parent/bus-tracking" },
    { label: "سداد الأقساط إلكترونياً", href: "/parent/payments" },
  ],
};
