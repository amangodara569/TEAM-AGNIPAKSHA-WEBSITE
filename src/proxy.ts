import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";

const SCANNER_PREFIXES = ["/wp-admin", "/wp-login", "/.env", "/.git", "/phpmyadmin"];

// Extract client IP safely from proxy headers for rate limiting.
function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

// Enforce allow-listed methods, Origin CSRF checks, scanner probe 404s, rate limits, and security headers.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lowerPath = pathname.toLowerCase();

  // Reject path traversal and common scanner probes immediately.
  if (
    lowerPath.includes("..") ||
    lowerPath.includes("%2e%2e") ||
    SCANNER_PREFIXES.some((prefix) => lowerPath === prefix || lowerPath.startsWith(`${prefix}/`))
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const isApi = pathname.startsWith("/api/");
  const method = request.method.toUpperCase();

  if (isApi) {
    // Only allow POST and OPTIONS on API endpoints.
    if (method !== "POST" && method !== "OPTIONS") {
      return NextResponse.json(
        { ok: false, error: "Method not allowed." },
        { status: 405, headers: { Allow: "POST, OPTIONS" } }
      );
    }

    // Reject cross-origin POST requests whose Origin does not match the request Host.
    if (method === "POST") {
      const origin = request.headers.get("origin");
      const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
      if (origin && host) {
        try {
          if (new URL(origin).host !== host) {
            return NextResponse.json(
              { ok: false, error: "Cross-origin request blocked." },
              { status: 403 }
            );
          }
        } catch {
          return NextResponse.json(
            { ok: false, error: "Invalid origin header." },
            { status: 403 }
          );
        }
      }
    }

    const rate = await checkRateLimit(`api:${getClientIp(request)}`, 20, 60_000);
    if (!rate.success) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }
  } else if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    return new NextResponse("Method Not Allowed", { status: 405 });
  }

  const response = NextResponse.next();
  response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
