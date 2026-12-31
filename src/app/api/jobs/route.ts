import { sql } from "@/lib/db";
import { JOB_FIELDS } from "@/lib/jobs";
import { rejectWrite } from "@/lib/read-only";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  const rows = await sql(
    `select id, ${JOB_FIELDS.join(", ")} from jobs order by job_number, id`,
  );
  return privateJson({ jobs: rows });
}

export async function POST(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}
