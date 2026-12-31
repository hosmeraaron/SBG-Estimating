import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { DataGrid } from "@/components/DataGrid";
import { tableByKey } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function FullTablePage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  const { table: key } = await params;
  const table = tableByKey(key);
  if (!table) notFound();
  return (
    <AppShell title={table.label} subtitle={`Captured file: ${table.file}`}>
      <DataGrid
        endpoint={`/api/tables/${table.key}`}
        columns={table.columns}
        emptyLabel="No rows in this table."
      />
    </AppShell>
  );
}
