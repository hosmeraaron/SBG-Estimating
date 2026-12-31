import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql<{ table_name: string; source_file: string; row_count: number }>(
    "select table_name, source_file, row_count from import_log order by table_name",
  );
  return NextResponse.json({ imports: rows });
}
