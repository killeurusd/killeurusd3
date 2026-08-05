import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.rewrite(new URL("/maintenance.html", request.url));
}

export const config = {
  matcher: ["/((?!maintenance\\.html|_next/|favicon\\.ico).*)"],
};
