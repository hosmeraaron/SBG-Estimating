"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["", "Job Information"],
  ["bid-items", "Bid Items"],
  ["indirect-items", "Indirect Items"],
  ["subcontractors", "Job Subcontractors"],
  ["prorates", "Prorates"],
  ["summary", "Summary"],
  ["rounding", "Rounding"],
  ["proposal", "Proposal"],
] as const;

export function JobNav({ jobId }: { jobId: string }) {
  const pathname = usePathname();
  return (
    <nav className="job-nav">
      {links.map(([slug, label]) => {
        const href = slug ? `/jobs/${jobId}/${slug}` : `/jobs/${jobId}`;
        const active = pathname === href;
        return (
          <Link key={label} href={href} className={active ? "active" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
