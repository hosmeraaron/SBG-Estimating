import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { sql } from "@/lib/db";
import { pageIsSignedIn } from "@/lib/page-viewer";

export const dynamic = "force-dynamic";

const tiles = [
  { href: "/jobs", title: "Jobs", detail: "Open a job and review its details" },
  { href: "/jobs", title: "Job Information", detail: "Bid date, estimator, status, office" },
  { href: "/tables/materials", title: "Materials", detail: "Materials and vendor costs" },
  { href: "/tables/labor", title: "Labor", detail: "Labor and labor-area rates" },
  { href: "/tables/equipment", title: "Equipment", detail: "Equipment and area rates" },
  { href: "/tables/subcontractors", title: "Subcontractor Items", detail: "Master list, no prices" },
  { href: "/tables/outside_trucking", title: "Outside Trucking", detail: "Items and vendor costs" },
  { href: "/tables/other_items", title: "Other Items", detail: "Other costs and vendor costs" },
  { href: "/tables/joint_venture", title: "Joint Venture", detail: "Joint venture items" },
  { href: "/tables/assemblies", title: "Assemblies", detail: "Assemblies and detail lines" },
  { href: "/tables/crews", title: "Crews", detail: "Crews and crew details" },
  { href: "/tables/owners", title: "Owners", detail: "Owners and agencies" },
  { href: "/jobs", title: "Bid Items", detail: "Estimated cost and bid price" },
  { href: "/jobs", title: "Indirect Items", detail: "Job indirect costs" },
  { href: "/jobs", title: "Job Subcontractors", detail: "Prices live on the job" },
  { href: "/jobs", title: "Prorates", detail: "Prorate items" },
  { href: "/jobs", title: "Summary", detail: "Job totals from stored lines" },
  { href: "/jobs", title: "Rounding", detail: "Rounded bid amounts" },
  { href: "/jobs", title: "Proposal", detail: "Conditions, header, and footer" },
];

export default async function DashboardPage() {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const imports = await sql<{ table_name: string; row_count: number }>(
    "select table_name, row_count from import_log order by table_name",
  );
  const jobs = await sql<{ id: number; job_number: string; description: string }>(
    "select id, job_number, description from jobs order by id",
  );
  const current = jobs[0];
  const jobHref = (slug: string) =>
    current ? (slug ? `/jobs/${current.id}/${slug}` : `/jobs/${current.id}`) : "/jobs";
  const dashboardTiles = tiles.map((tile) => {
    const jobSlugs: Record<string, string> = {
      "Job Information": "",
      "Bid Items": "bid-items",
      "Indirect Items": "indirect-items",
      "Job Subcontractors": "subcontractors",
      Prorates: "prorates",
      Summary: "summary",
      Rounding: "rounding",
      Proposal: "proposal",
    };
    if (tile.title in jobSlugs) return { ...tile, href: jobHref(jobSlugs[tile.title]) };
    return tile;
  });
  return (
    <AppShell
      title="Workflow Navigator"
      subtitle={
        current
          ? `Current job: ${current.job_number} ${current.description}`
          : "South Bay Grading estimating. Company tables are loaded from the captured rate files."
      }
    >
      <div className="stats">
        <div className="stat">
          <span>Jobs</span>
          <strong>{jobs.length}</strong>
        </div>
        <div className="stat">
          <span>Imported tables</span>
          <strong>{imports.length}</strong>
        </div>
        <div className="stat">
          <span>Imported rows</span>
          <strong>{imports.reduce((sum, row) => sum + Number(row.row_count), 0)}</strong>
        </div>
      </div>
      <h2 className="section-title">Dashboard</h2>
      <div className="tiles">
        {dashboardTiles.map((tile) => (
          <Link className="tile" href={tile.href} key={tile.title}>
            <strong>{tile.title}</strong>
            <span>{tile.detail}</span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
