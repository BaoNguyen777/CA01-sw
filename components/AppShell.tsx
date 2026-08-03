 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, LayoutDashboard, ClipboardCheck, Search, GraduationCap } from "lucide-react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const nav = [
    ["/", "Dashboard", LayoutDashboard],
    ["/topics", "Chuyên đề", BookOpen],
    ["/practice", "Luyện tập", GraduationCap],
    ["/exam", "Thi thử CA01", ClipboardCheck],
  ] as const;

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">∫</span>
            <span>CA01 MATH</span>
          </Link>
          <nav className="nav">
            {nav.map(([href, label, Icon]) => (
              <Link key={href} href={href} className={pathname === href ? "active" : ""}>
                <Icon size={14} style={{verticalAlign:"-2px", marginRight:5}} />{label}
              </Link>
            ))}
          </nav>
          <div className="top-actions">
            <Link href="/search" className="icon-btn" aria-label="Tìm kiếm"><Search size={18}/></Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </>
  );
}
