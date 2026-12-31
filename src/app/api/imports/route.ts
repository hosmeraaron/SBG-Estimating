import { sql } from "@/lib/db";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  const rows = await sql<{ table_name: string; source_file: string; row_count: number }>(
    "select table_name, source_file, row_count from import_log order by table_name",
  );
  return privateJson({ imports: rows });
}
