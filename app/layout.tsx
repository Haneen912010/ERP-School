import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";
import { SchoolSyncProvider } from "../context/SchoolSyncContext";

const cairo = Cairo({ subsets: ["arabic"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "Enterprise School ERP",
  description: "نظام إدارة المدارس التكنولوجية المتكامل",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar">
      <body className={`${cairo.className} antialiased`}>
        <AppProvider>
          <SchoolSyncProvider>{children}</SchoolSyncProvider>
        </AppProvider>
      </body>
    </html>
  );
}
