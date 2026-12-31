import { NextResponse } from "next/server";
import { getIdentity, requireTeamRole } from "../cursor/identity";

export async function middleware(request: Request) {
  const identity = await getIdentity(request);
  if (!identity.verified) {
    return new NextResponse("Sign in to open the estimating app.", {
      status: 401,
      headers: {
        "cache-control": "private, no-store",
        "content-type": "text/plain; charset=utf-8",
      },
    });
  }
  const teammate = requireTeamRole(identity, ["admin", "member"]);
  if (teammate instanceof Response) {
    return new NextResponse("Sign in to open the estimating app.", {
      status: 403,
      headers: {
        "cache-control": "private, no-store",
        "content-type": "text/plain; charset=utf-8",
      },
    });
  }
  const response = NextResponse.next();
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
