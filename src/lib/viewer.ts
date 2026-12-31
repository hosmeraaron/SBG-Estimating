import { NextResponse } from "next/server";
import { getIdentity, requireIdentity, requireTeamRole } from "../../cursor/identity";

const PRIVATE_HEADERS = { "cache-control": "private, no-store" };

export async function requireTeammate(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  return requireTeamRole(identity, ["admin", "member"]);
}

export async function teammatePage(headerList: Headers) {
  const identity = await getIdentity(headerList);
  if (!identity.verified) return false;
  const teammate = requireTeamRole(identity, ["admin", "member"]);
  return !(teammate instanceof Response);
}

export function privateJson(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: PRIVATE_HEADERS });
}
