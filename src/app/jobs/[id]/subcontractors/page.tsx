import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { JobLines } from "@/components/JobLines";
import { pageIsSignedIn } from "@/lib/page-viewer";

const columns = [
  { key: "vendor_name", label: "Vendor" },
  { key: "code", label: "Code" },
  { key: "description", label: "Description" },
  { key: "quantity", label: "Quantity" },
  { key: "um", label: "UM" },
  { key: "unit_cost", label: "Unit Cost" },
  { key: "total_cost", label: "Total Cost" },
  { key: "listed_bid_amount", label: "Listed Bid Amount" },
  { key: "markup_percent", label: "Markup %" },
  { key: "markup_amount", label: "Markup Amount" },
  { key: "percent_of_item", label: "% of Item" },
  { key: "bid_item_description", label: "Bid Item" },
];

export default async function JobSubcontractorsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell
      title="Job Subcontractors"
      subtitle="Prices belong on the job. The subcontractor master has no price columns."
    >
      <JobNav jobId={id} />
      <JobLines
        jobId={id}
        kind="subcontractors"
        columns={columns}
        note="The captured Job Subcontractors footer showed $0.00 while these priced lines were visible. This screen keeps the line amounts and does not invent a markup."
      />
    </AppShell>
  );
}
