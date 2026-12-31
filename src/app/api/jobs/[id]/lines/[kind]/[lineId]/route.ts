import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { LINE_TABLES, type LineKind } from "@/lib/jobs";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string; kind: string; lineId: string }> };

function lineDef(kind: string) {
  if (kind in LINE_TABLES) return LINE_TABLES[kind as LineKind];
  return null;
}

export async function PATCH(request: Request, context: Ctx) {
  const { id, kind, lineId } = await context.params;
  const def = lineDef(kind);
  const jobId = Number(id);
  const rowId = Number(lineId);
  if (!def || !Number.isInteger(jobId) || !Number.isInteger(rowId)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const body = (await request.json()) as { field?: unknown; value?: unknown };
  const field = typeof body.field === "string" ? body.field : "";
  const value = typeof body.value === "string" ? body.value : null;
  if (!(def.columns as readonly string[]).includes(field) || value === null) {
    return NextResponse.json({ error: "Invalid field" }, { status: 400 });
  }
  const rows = await sql(
    `update ${def.table} set ${field} = $1
     where id = $2 and job_id = $3
     returning id, ${def.columns.join(", ")}`,
    [value, rowId, jobId],
  );
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ row: rows[0] });
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id, kind, lineId } = await context.params;
  const def = lineDef(kind);
  const jobId = Number(id);
  const rowId = Number(lineId);
  if (!def || !Number.isInteger(jobId) || !Number.isInteger(rowId)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  await sql(`delete from ${def.table} where id = $1 and job_id = $2`, [rowId, jobId]);
  return NextResponse.json({ ok: true });
}
