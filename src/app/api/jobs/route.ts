import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { JOB_FIELDS } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql(
    `select id, ${JOB_FIELDS.join(", ")} from jobs order by job_number, id`,
  );
  return NextResponse.json({ jobs: rows });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const values = JOB_FIELDS.map((field) =>
    typeof body[field] === "string" ? body[field] : "",
  );
  const inserted = await sql(
    `insert into jobs (${JOB_FIELDS.join(", ")})
     values (${JOB_FIELDS.map((_, index) => `$${index + 1}`).join(", ")})
     returning id, ${JOB_FIELDS.join(", ")}`,
    values,
  );
  return NextResponse.json({ job: inserted[0] });
}
