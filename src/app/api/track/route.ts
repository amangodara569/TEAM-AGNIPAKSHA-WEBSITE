import { NextResponse } from "next/server";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { MAX_TRACK_BYTES, trackBatchSchema } from "@/lib/tracking/schemas";
import { getStatsStore } from "@/lib/tracking/store";
import { parseBody } from "@/lib/validation/helpers";

const BOT_UA_PATTERN = /bot|crawler|spider|slurp|mediapartners/i;

// Record anonymous aggregate section views without storing IP, UA, referrer, or IDs.
export const POST = withSafeHandler(async (request: Request) => {
  const userAgent = request.headers.get("user-agent") ?? "";
  if (BOT_UA_PATTERN.test(userAgent)) {
    return new NextResponse(null, { status: 204 });
  }

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = await checkRateLimit(`track:${clientIp}`, 30, 60_000);
  if (!rate.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests." },
      { status: 429 }
    );
  }

  const parsed = await parseBody(request, trackBatchSchema, MAX_TRACK_BYTES);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status }
    );
  }

  await getStatsStore().recordBatch(parsed.data.events);
  return new NextResponse(null, { status: 204 });
});

// Reject non-POST methods on /api/track.
export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
