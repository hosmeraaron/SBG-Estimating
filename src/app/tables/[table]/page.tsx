import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { tableByKey } from "@/lib/catalog";
import { pageIsSignedIn } from "@/lib/page-viewer";
import { TableWorkspace } from "./TableWorkspace";

export const dynamic = "force-dynamic";

export default async function TablePage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { table: key } = await params;
  const table = tableByKey(key);
  if (!table || table.parentKey) notFound();
  const child = [
    "material_vendor_costs",
    "equipment_rates",
    "outside_trucking_vendor_costs",
    "other_vendor_costs",
    "assembly_details",
    "crew_details",
  ]
    .map((childKey) => tableByKey(childKey))
    .find((item) => item?.parentKey === table.key);

  const columns =
    table.key === "labor"
      ? [
          ...table.columns.filter((column) =>
            ["code", "description", "labor_area", "labor_area_name", "trade", "hourly_wage", "daily_subsidy"].includes(
              column.key,
            ),
          ),
          ...table.columns.filter(
            (column) =>
              !["code", "description", "labor_area", "labor_area_name", "trade", "hourly_wage", "daily_subsidy"].includes(
                column.key,
              ),
          ),
        ]
      : table.columns;

  return (
    <AppShell title={table.label} subtitle={`Captured file: ${table.file}`}>
      <TableWorkspace
        tableKey={table.key}
        columns={columns}
        childKey={child?.key}
        childLabel={child?.label}
        childColumns={child?.columns}
        childFilterColumn={child?.parentFilterColumn}
      />
    </AppShell>
  );
}
