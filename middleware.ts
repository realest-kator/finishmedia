import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET_STRING = process.env.JWT_SECRET;
if (!JWT_SECRET_STRING && process.env.NODE_ENV === "production") {
  throw new Error("[SECURITY] JWT_SECRET environment variable is not set.");
}
const SECRET_KEY = new TextEncoder().encode(
  JWT_SECRET_STRING || "finishmedia-local-dev-only"
);
const ADMIN_COOKIE = "cfg_admin_token";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/locker" || pathname === "/locker/") {
    return NextResponse.next();
  }

  if (pathname.startsWith("/locker/") && !pathname.startsWith("/api/admin/auth")) {
    const token = req.cookies.get(ADMIN_COOKIE)?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/locker", req.url));
    }
    try {
      const { payload } = await jwtVerify(token, SECRET_KEY, {
        algorithms: ["HS256"],
      });
      if (payload.role !== "admin" && payload.role !== "editor") {
        return NextResponse.redirect(new URL("/locker", req.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/locker", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/locker/:path*"],
};
