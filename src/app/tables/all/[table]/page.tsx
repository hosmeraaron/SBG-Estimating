import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { DataGrid } from "@/components/DataGrid";
import { tableByKey } from "@/lib/catalog";
import { pageIsSignedIn } from "@/lib/page-viewer";

export const dynamic = "force-dynamic";

export default async function FullTablePage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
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
