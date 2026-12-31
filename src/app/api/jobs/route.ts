import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { JOB_FIELDS } from "@/lib/jobs";
import { rejectWrite } from "@/lib/read-only";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql(
    `select id, ${JOB_FIELDS.join(", ")} from jobs order by job_number, id`,
  );
  return NextResponse.json({ jobs: rows });
}

export async function POST() {
  return rejectWrite();
}
