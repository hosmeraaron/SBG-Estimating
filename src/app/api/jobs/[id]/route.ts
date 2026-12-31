import { sql } from "@/lib/db";
import { JOB_FIELDS } from "@/lib/jobs";
import { rejectWrite } from "@/lib/read-only";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: Ctx) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;

  const { id } = await context.params;
  const jobId = Number(id);
  if (!Number.isInteger(jobId) || jobId < 1) {
    return privateJson({ error: "Invalid id" }, 400);
  }
  const rows = await sql(
    `select id, ${JOB_FIELDS.join(", ")} from jobs where id = $1`,
    [jobId],
  );
  if (!rows[0]) return privateJson({ error: "Not found" }, 404);
  return privateJson({ job: rows[0] });
}

export async function PATCH(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}
