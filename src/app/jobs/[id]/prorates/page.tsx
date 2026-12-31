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
];

export default async function ProratesPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell title="Prorate Items" subtitle="Prorate lines for this job.">
      <JobNav jobId={id} />
      <JobLines
        jobId={id}
        kind="prorates"
        columns={columns}
        note="The captured prorate grid for job 2606 was empty. Spread choices from SharpeSoft are not calculated in this first version."
      />
    </AppShell>
  );
}
