import { rejectWrite } from "@/lib/read-only";

export const dynamic = "force-dynamic";

export async function PATCH() {
  return rejectWrite();
}

export async function DELETE() {
  return rejectWrite();
}
