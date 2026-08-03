import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "../components/AppShell";

export const metadata: Metadata = {
  title: "CA01 Math — Ôn thi Văn bằng 2 Công an",
  description: "Nền tảng học và luyện Toán cao cấp theo cấu trúc CA01.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body><AppShell>{children}</AppShell></body></html>;
}
