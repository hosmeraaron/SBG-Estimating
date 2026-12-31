import { NextResponse } from "next/server";
import { quoteIdent, tableByKey } from "@/lib/catalog";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ table: string }> };

export async function GET(request: Request, context: Ctx) {
  const { table: key } = await context.params;
  const table = tableByKey(key);
  if (!table) return NextResponse.json({ error: "Unknown table" }, { status: 404 });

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
  return NextResponse.json({
    table: table.key,
    label: table.label,
    columns: table.columns,
    total: Number(countRows[0]?.count ?? "0"),
    rows,
  });
}

export async function POST(request: Request, context: Ctx) {
  const { table: key } = await context.params;
  const table = tableByKey(key);
  if (!table) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  const body = (await request.json()) as Record<string, unknown>;
  const columns = table.columns.map((column) => column.key);
  const values = columns.map((column) =>
    typeof body[column] === "string" ? body[column] : "",
  );
  const inserted = await sql<Record<string, string | number>>(
    `insert into ${quoteIdent(table.key)} (${columns.map(quoteIdent).join(", ")})
     values (${values.map((_, index) => `$${index + 1}`).join(", ")})
     returning id, ${columns.map(quoteIdent).join(", ")}`,
    values,
  );
  return NextResponse.json({ row: inserted[0] });
}
