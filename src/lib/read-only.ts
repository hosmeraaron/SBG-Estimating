import { NextResponse } from "next/server";

export function rejectWrite() {
  return NextResponse.json(
    { error: "This estimating app is read-only." },
    { status: 405, headers: { allow: "GET, HEAD" } },
  );
}
