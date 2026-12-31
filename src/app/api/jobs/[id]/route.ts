import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { JOB_FIELDS } from "@/lib/jobs";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Ctx) {
  const { id } = await context.params;
  const jobId = Number(id);
  if (!Number.isInteger(jobId) || jobId < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const rows = await sql(
    `select id, ${JOB_FIELDS.join(", ")} from jobs where id = $1`,
    [jobId],
  );
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ job: rows[0] });
}

export async function PATCH(request: Request, context: Ctx) {
  const { id } = await context.params;
  const jobId = Number(id);
  if (!Number.isInteger(jobId) || jobId < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const body = (await request.json()) as Record<string, unknown>;
  const updates: string[] = [];
  const params: unknown[] = [];
  for (const field of JOB_FIELDS) {
    if (typeof body[field] === "string") {
      params.push(body[field]);
      updates.push(`${field} = $${params.length}`);
    }
  }
  if (updates.length === 0) {
    return NextResponse.json({ error: "No fields" }, { status: 400 });
  }
  params.push(jobId);
  const rows = await sql(
    `update jobs set ${updates.join(", ")}, updated_at = now()
     where id = $${params.length}
     returning id, ${JOB_FIELDS.join(", ")}`,
    params,
  );
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ job: rows[0] });
}
