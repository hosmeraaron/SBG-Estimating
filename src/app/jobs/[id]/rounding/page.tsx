import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { JobLines } from "@/components/JobLines";
import { pageIsSignedIn } from "@/lib/page-viewer";

const columns = [
  { key: "item", label: "Item" },
  { key: "description", label: "Description" },
  { key: "quantity", label: "Quantity" },
  { key: "um", label: "UM" },
  { key: "unit_cost", label: "Unit Cost" },
  { key: "total_cost", label: "Total Cost" },
  { key: "bid_unit", label: "Bid Unit" },
  { key: "bid_total", label: "Bid Total" },
  { key: "rounded_unit", label: "Rounded Unit" },
  { key: "rounded_total", label: "Rounded Total" },
];

export default async function RoundingPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell title="Rounding Sheet" subtitle="Rounded bid amounts for this job.">
      <JobNav jobId={id} />
      <JobLines
        jobId={id}
        kind="rounding"
        columns={columns}
        note="Rounding lines are job data. Captured rounding amounts from the SharpeSoft screenshot were not imported as company rates."
      />
    </AppShell>
  );
}
