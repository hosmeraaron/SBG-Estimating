import { NextResponse } from "next/server";
import { quoteIdent, tableByKey } from "@/lib/catalog";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ table: string; id: string }> };

export async function PATCH(request: Request, context: Ctx) {
  const { table: key, id } = await context.params;
  const table = tableByKey(key);
  if (!table) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  const rowId = Number(id);
  if (!Number.isInteger(rowId) || rowId < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const body = (await request.json()) as { field?: unknown; value?: unknown };
  const field = typeof body.field === "string" ? body.field : "";
  const value = typeof body.value === "string" ? body.value : null;
  if (!table.columns.some((column) => column.key === field) || value === null) {
    return NextResponse.json({ error: "Invalid field" }, { status: 400 });
  }
  const updated = await sql<Record<string, string | number>>(
    `update ${quoteIdent(table.key)} set ${quoteIdent(field)} = $1 where id = $2
     returning id, ${table.columns.map((column) => quoteIdent(column.key)).join(", ")}`,
    [value, rowId],
  );
  if (!updated[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ row: updated[0] });
}

export async function DELETE(_request: Request, context: Ctx) {
  const { table: key, id } = await context.params;
  const table = tableByKey(key);
  if (!table) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  const rowId = Number(id);
  if (!Number.isInteger(rowId) || rowId < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  await sql(`delete from ${quoteIdent(table.key)} where id = $1`, [rowId]);
  return NextResponse.json({ ok: true });
}
