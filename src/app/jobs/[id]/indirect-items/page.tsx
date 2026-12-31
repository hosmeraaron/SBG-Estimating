import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { JobLines } from "@/components/JobLines";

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

export default async function IndirectItemsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell title="Indirect Items" subtitle="Indirect costs stored on this job.">
      <JobNav jobId={id} />
      <JobLines jobId={id} kind="indirect-items" columns={columns} />
    </AppShell>
  );
}
