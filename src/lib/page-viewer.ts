import { headers } from "next/headers";
import { teammatePage } from "@/lib/viewer";

export async function pageIsSignedIn() {
  return teammatePage(await headers());
}
