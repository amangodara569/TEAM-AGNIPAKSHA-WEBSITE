import { NextResponse } from "next/server";
import { reportServerError } from "@/lib/security/sentry";

// Wrap API handlers so unexpected exceptions return a safe generic 500 without stack traces.
export function withSafeHandler(
  handler: (request: Request) => Promise<Response>
): (request: Request) => Promise<Response> {
  return async (request: Request) => {
    try {
      return await handler(request);
    } catch (error) {
      reportServerError(error, "api-route");
      return NextResponse.json(
        { ok: false, error: "An unexpected error occurred." },
        { status: 500 }
      );
    }
  };
}
