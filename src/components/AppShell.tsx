"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const groups = [
  {
    label: "Job setup",
    links: [
      { href: "/", label: "Dashboard" },
      { href: "/jobs", label: "Jobs" },
    ],
  },
  {
    label: "Company tables",
    links: [
      { href: "/tables/materials", label: "Materials" },
      { href: "/tables/labor", label: "Labor" },
      { href: "/tables/equipment", label: "Equipment" },
      { href: "/tables/subcontractors", label: "Subcontractor Items" },
      { href: "/tables/outside_trucking", label: "Outside Trucking" },
      { href: "/tables/other_items", label: "Other Items" },
      { href: "/tables/joint_venture", label: "Joint Venture" },
      { href: "/tables/assemblies", label: "Assemblies" },
      { href: "/tables/crews", label: "Crews" },
      { href: "/tables/owners", label: "Owners" },
    ],
  },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <strong>South Bay Grading</strong>
          <span>Estimating</span>
        </div>
        {groups.map((group) => (
          <nav className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={active ? "active" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        ))}
      </aside>
      <div className="main">
        <header className="topbar">
          <div>
            <h1>{title}</h1>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <div className="meta">Company office: SBG</div>
        </header>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
