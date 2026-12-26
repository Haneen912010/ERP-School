export interface StudentAccount {
  username: string;
  password: string;
  parentUsername: string;
  fullName: string;
  grade: "الصف الأول الثانوي" | "الصف الثاني الثانوي" | "الصف الثالث الثانوي";
  department: string;
  deptShort: string;
  subjects: { name: string; score: number; color: string }[];
  fees: { total: number; paid: number; dueDate: string };
}

export interface TeacherAccount {
  username: string;
  password: string;
  subject: string;
  dept: string;
  grades: string[];
}

export const STUDENTS_DB: StudentAccount[] = [
  {
    username: "Haneen",
    password: "1/10/2009",
    parentUsername: "ولي امر حنين",
    fullName: "حنين (Haneen)",
    grade: "الصف الثالث الثانوي",
    department: "قسم حاسب آلي",
    deptShort: "حاسبات",
    subjects: [
      { name: "شبكات الحاسب", score: 96, color: "#10b981" },
      { name: "صيانة لابتوب", score: 94, color: "#06b6d4" },
      { name: "سيسكو (Cisco)", score: 92, color: "#8b5cf6" },
      { name: "في إم وير (VMware)", score: 95, color: "#f59e0b" },
      { name: "ميكانيكا", score: 88, color: "#ec4899" },
      { name: "لغة إنجليزية", score: 91, color: "#14b8a6" },
    ],
    fees: { total: 15000, paid: 10000, dueDate: "2027-01-15" },
  },
  {
    username: "Sama",
    password: "23/10/2009",
    parentUsername: "ولي امر سما",
    fullName: "سما (Sama)",
    grade: "الصف الثالث الثانوي",
    department: "قسم حاسب آلي",
    deptShort: "حاسبات",
    subjects: [
      { name: "شبكات الحاسب", score: 89, color: "#10b981" },
      { name: "صيانة لابتوب", score: 85, color: "#06b6d4" },
      { name: "سيسكو (Cisco)", score: 90, color: "#8b5cf6" },
      { name: "في إم وير (VMware)", score: 87, color: "#f59e0b" },
      { name: "ميكانيكا", score: 82, color: "#ec4899" },
      { name: "لغة إنجليزية", score: 94, color: "#14b8a6" },
    ],
    fees: { total: 15000, paid: 15000, dueDate: "مسدد بالكامل" },
  },
  {
    username: "Mohammed 10",
    password: "9/1/2010",
    parentUsername: "ولي امر محمد 10",
    fullName: "محمد 10 (Mohammed 10)",
    grade: "الصف الثالث الثانوي",
    department: "قسم حاسب آلي",
    deptShort: "حاسبات",
    subjects: [
      { name: "شبكات الحاسب", score: 81, color: "#10b981" },
      { name: "صيانة لابتوب", score: 84, color: "#06b6d4" },
      { name: "سيسكو (Cisco)", score: 79, color: "#8b5cf6" },
      { name: "في إم وير (VMware)", score: 83, color: "#f59e0b" },
      { name: "ميكانيكا", score: 78, color: "#ec4899" },
      { name: "لغة إنجليزية", score: 80, color: "#14b8a6" },
    ],
    fees: { total: 15000, paid: 7500, dueDate: "2027-01-20" },
  },
  {
    username: "Mohammed",
    password: "12345",
    parentUsername: "ولي امر محمد",
    fullName: "محمد (Mohammed)",
    grade: "الصف الثالث الثانوي",
    department: "قسم إلكترونيات",
    deptShort: "إلكترونيات",
    subjects: [
      { name: "دوائر إلكترونية", score: 93, color: "#10b981" },
      { name: "ميكانيكا", score: 87, color: "#f59e0b" },
      { name: "شبكات الحاسب", score: 90, color: "#8b5cf6" },
    ],
    fees: { total: 15000, paid: 12000, dueDate: "2027-01-10" },
  },
];

export const TEACHERS_DB: TeacherAccount[] = [
  {
    username: "علي فؤاد",
    password: "147",
    subject: "حاسب آلي",
    dept: "قسم حاسبات",
    grades: ["الصف الثالث الثانوي"],
  },
  {
    username: "الاء ضبعون",
    password: "159",
    subject: "لغة إنجليزية",
    dept: "اللغات",
    grades: ["الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي"],
  },
  {
    username: "نورهان",
    password: "123",
    subject: "ميكانيكا",
    dept: "الهندسة والميكانيكا",
    grades: ["الصف الثالث الثانوي"],
  },
  {
    username: "اسراء علي",
    password: "345",
    subject: "حاسب آلي",
    dept: "قسم حاسبات",
    grades: ["الصف الأول الثانوي", "الصف الثاني الثانوي"],
  },
];
