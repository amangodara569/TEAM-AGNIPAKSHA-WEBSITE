import type { ZodType } from "zod";

export type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status: 400 | 413 };

// Strip null/control chars, normalize to NFC, and trim outer whitespace.
export function cleanString(value: string): string {
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .normalize("NFC")
    .trim();
}

// Allow only relative same-origin paths (rejects protocol-relative //, backslashes, and schemes).
export function sanitizeRedirect(target: string, fallback = "/"): string {
  const cleaned = cleanString(target);
  if (!cleaned.startsWith("/")) return fallback;
  if (cleaned.startsWith("//") || cleaned.startsWith("/\\")) return fallback;
  if (cleaned.includes(":")) return fallback;
  return cleaned;
}

// Validate URL query parameters against an allow-list Zod schema.
export function parseSearchParams<T>(
  searchParams: URLSearchParams | Record<string, string | string[] | undefined>,
  schema: ZodType<T>
): ParseResult<T> {
  const raw: Record<string, string> = {};
  if (searchParams instanceof URLSearchParams) {
    searchParams.forEach((val, key) => {
      raw[key] = cleanString(val);
    });
  } else {
    for (const [key, val] of Object.entries(searchParams)) {
      if (typeof val === "string") raw[key] = cleanString(val);
      else if (Array.isArray(val) && typeof val[0] === "string") raw[key] = cleanString(val[0]);
    }
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: "Invalid query parameters.", status: 400 };
  }
  return { ok: true, data: parsed.data };
}

// Validate dynamic route params against a Zod schema.
export function parseParams<T>(
  params: Record<string, string | string[] | undefined>,
  schema: ZodType<T>
): ParseResult<T> {
  const parsed = schema.safeParse(params);
  if (!parsed.success) {
    return { ok: false, error: "Invalid route parameters.", status: 400 };
  }
  return { ok: true, data: parsed.data };
}

// Read and validate a JSON request body with a strict byte limit before parsing.
export async function parseBody<T>(
  request: Request,
  schema: ZodType<T>,
  maxBytes = 16_384
): Promise<ParseResult<T>> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (contentType && !contentType.includes("application/json")) {
    return { ok: false, error: "Unsupported content type.", status: 400 };
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return { ok: false, error: "Request payload too large.", status: 413 };
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, error: "Invalid request body.", status: 400 };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return { ok: false, error: "Request payload too large.", status: 413 };
  }

  let json: unknown;
  try {
    json = JSON.parse(rawText);
  } catch {
    return { ok: false, error: "Invalid JSON request.", status: 400 };
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return { ok: false, error: "Invalid contact form payload.", status: 400 };
  }
  return { ok: true, data: parsed.data };
}
