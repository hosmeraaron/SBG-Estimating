import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { LINE_TABLES, type LineKind } from "@/lib/jobs";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string; kind: string }> };

function lineDef(kind: string) {
  if (kind in LINE_TABLES) return LINE_TABLES[kind as LineKind];
  return null;
}

export async function GET(_request: Request, context: Ctx) {
  const { id, kind } = await context.params;
  const def = lineDef(kind);
  const jobId = Number(id);
  if (!def || !Number.isInteger(jobId) || jobId < 1) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const rows = await sql(
    `select id, ${def.columns.join(", ")} from ${def.table}
     where job_id = $1 order by sort_order, id`,
    [jobId],
  );
  return NextResponse.json({ rows });
}

export async function POST(request: Request, context: Ctx) {
  const { id, kind } = await context.params;
  const def = lineDef(kind);
  const jobId = Number(id);
  if (!def || !Number.isInteger(jobId) || jobId < 1) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const body = (await request.json()) as Record<string, unknown>;
  const values = def.columns.map((column) =>
    typeof body[column] === "string" ? body[column] : "",
  );
  const inserted = await sql(
    `insert into ${def.table} (job_id, ${def.columns.join(", ")}, sort_order)
     values ($1, ${def.columns.map((_, index) => `$${index + 2}`).join(", ")},
       coalesce((select max(sort_order) from ${def.table} where job_id = $1), 0) + 1)
     returning id, ${def.columns.join(", ")}`,
    [jobId, ...values],
  );
  return NextResponse.json({ row: inserted[0] });
}
