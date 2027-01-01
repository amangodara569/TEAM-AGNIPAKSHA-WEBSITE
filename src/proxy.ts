import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getEnv } from "@/lib/env";
import { checkRateLimit } from "@/lib/security/rate-limit";

const SCANNER_PREFIXES = [
  "/wp-admin",
  "/wp-login",
  "/.env",
  "/.git",
  "/phpmyadmin",
  "/xmlrpc.php",
];
const MAX_URL_LENGTH = 2048;
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

// Extract client IP safely from proxy headers for rate limiting.
function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

// All production domains that are allowed to serve this site.
// Add any new custom domain here so our Host security check does not block it.
const PRODUCTION_HOSTS = [
  "agnipaksha.space",
  "www.agnipaksha.space",
  "team-agnipaksha.vercel.app",
];

// Build an allow-listed Host set from our verified domains, env vars, and local dev/test hosts.
function getAllowedHosts(): Set<string> {
  // Read the main site URL from env (e.g. "https://agnipaksha.space") and extract its host.
  const siteHost = new URL(getEnv().NEXT_PUBLIC_SITE_URL).host.toLowerCase();

  // Include both the bare domain and its "www." version automatically.
  const siteHostPair = siteHost.startsWith("www.")
    ? siteHost.slice(4)
    : `www.${siteHost}`;

  // Vercel automatically sets these hostnames for preview and production deployments.
  const vercelHosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]
    .filter((host): host is string => Boolean(host))
    .map((host) => host.toLowerCase());

  return new Set([
    siteHost,
    siteHostPair,
    ...PRODUCTION_HOSTS,
    ...vercelHosts,
    "localhost",
    "127.0.0.1",
  ]);
}

// Build per-request CSP with a cryptographic nonce for scripts.
function buildCsp(nonce: string): string {
  const isDev = process.env.NODE_ENV !== "production";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

// Enforce allow-listed hosts, URL caps, methods, Origin CSRF checks, scanner 404s, rate limits, and CSP nonces.
export async function proxy(request: NextRequest) {
  if (request.nextUrl.href.length > MAX_URL_LENGTH) {
    return new NextResponse("URI Too Long", { status: 414 });
  }

  const hostHeader = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  ).toLowerCase();
  const hostnameOnly = hostHeader.split(":")[0] ?? "";
  if (hostnameOnly && !getAllowedHosts().has(hostnameOnly) && !getAllowedHosts().has(hostHeader)) {
    return new NextResponse("Invalid Host", { status: 400 });
  }

  const { pathname } = request.nextUrl;
  const lowerPath = pathname.toLowerCase();

  // Reject null bytes, path traversal, and common scanner probes immediately.
  if (
    lowerPath.includes("\0") ||
    lowerPath.includes("%00") ||
    lowerPath.includes("..") ||
    lowerPath.includes("%2e%2e") ||
    SCANNER_PREFIXES.some(
      (prefix) => lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)
    )
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const isApi = pathname.startsWith("/api/");
  const method = request.method.toUpperCase();

  if (isApi) {
    if (method !== "POST" && method !== "OPTIONS") {
      return NextResponse.json(
        { ok: false, error: "Method not allowed." },
        { status: 405, headers: { Allow: "POST, OPTIONS" } }
      );
    }

    if (MUTATING_METHODS.has(method)) {
      const origin = request.headers.get("origin");
      if (origin && hostHeader) {
        try {
          if (new URL(origin).host.toLowerCase() !== hostHeader) {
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

    const rate = await checkRateLimit(`api:${getClientIp(request)}`, 60, 60_000);
    if (!rate.success) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }
  } else {
    if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
      return new NextResponse("Method Not Allowed", { status: 405 });
    }
    const isLocalhost = hostnameOnly === "localhost" || hostnameOnly === "127.0.0.1";
    if (!isLocalhost) {
      const pageRate = await checkRateLimit(`page:${getClientIp(request)}`, 240, 60_000);
      if (!pageRate.success) {
        return new NextResponse("Too Many Requests", {
          status: 429,
          headers: { "Retry-After": "60" },
        });
      }
    }

    // Permanently redirect /home (or /home/) to the canonical homepage "/" with HTTP 301.
    if (lowerPath === "/home" || lowerPath === "/home/") {
      const homeUrl = request.nextUrl.clone();
      homeUrl.pathname = "/";
      return NextResponse.redirect(homeUrl, { status: 301 });
    }
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCsp(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  // Next.js reads Content-Security-Policy from requestHeaders during SSR to attach the nonce to all scripts.
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  // Prevent shared caches from storing responses that depend on cookies or query strings.
  if (isApi || request.nextUrl.search.length > 0 || request.cookies.size > 0) {
    response.headers.set("Cache-Control", "no-store");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
