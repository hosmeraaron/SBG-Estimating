import { rejectWrite } from "@/lib/read-only";
import { requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}

export async function DELETE(request: Request) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;
  return rejectWrite();
}
