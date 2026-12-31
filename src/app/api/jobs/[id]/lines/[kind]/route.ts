import { sql } from "@/lib/db";
import { LINE_TABLES, type LineKind } from "@/lib/jobs";
import { rejectWrite } from "@/lib/read-only";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string; kind: string }> };

function lineDef(kind: string) {
  if (kind in LINE_TABLES) return LINE_TABLES[kind as LineKind];
  return null;
}

export async function GET(request: Request, context: Ctx) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;

  const { id, kind } = await context.params;
  const def = lineDef(kind);
  const jobId = Number(id);
  if (!def || !Number.isInteger(jobId) || jobId < 1) {
    return privateJson({ error: "Invalid request" }, 400);
  }
  const rows = await sql(
    `select id, ${def.columns.join(", ")} from ${def.table}
     where job_id = $1 order by sort_order, id`,
    [jobId],
  );
  return privateJson({ rows });
}

export async function POST(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}
