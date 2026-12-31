import { quoteIdent, tableByKey } from "@/lib/catalog";
import { sql } from "@/lib/db";
import { rejectWrite } from "@/lib/read-only";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ table: string }> };

export async function GET(request: Request, context: Ctx) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;

  const { table: key } = await context.params;
  const table = tableByKey(key);
  if (!table) return privateJson({ error: "Unknown table" }, 404);

  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.trim() ?? "";
  const filter = url.searchParams.get("filter")?.trim() ?? "";
  const columns = table.columns.map((column) => quoteIdent(column.key));
  const params: unknown[] = [];
  const where: string[] = [];

  if (filter && table.filterColumn) {
    params.push(filter);
    where.push(`${quoteIdent(table.filterColumn)} = $${params.length}`);
  }
  if (q) {
    params.push(`%${q}%`);
    const idx = params.length;
    where.push(
      `(${columns.map((column) => `${column} ilike $${idx}`).join(" or ")})`,
    );
  }

  const whereSql = where.length ? `where ${where.join(" and ")}` : "";
  const rows = await sql<Record<string, string | number>>(
    `select id, ${columns.join(", ")} from ${quoteIdent(table.key)} ${whereSql} order by id`,
    params,
  );
  const countRows = await sql<{ count: string }>(
    `select count(*)::text as count from ${quoteIdent(table.key)}`,
  );
  return privateJson({
    table: table.key,
    label: table.label,
    columns: table.columns,
    total: Number(countRows[0]?.count ?? "0"),
    rows,
  });
}

export async function POST(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}
