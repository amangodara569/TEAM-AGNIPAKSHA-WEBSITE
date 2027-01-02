// Shared pure helpers and constants for heading scramble parsing (safe for both RSC and client)

// Pool of uppercase letters, digits, and safe symbols displayed while letters decode
export const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@/<>";

// Scramble letters and digits only so spaces and punctuation (& . - , :) stay fixed
const SCRAMBLEABLE_CHAR_RE = /^[A-Za-z0-9]$/;

// Match team, rocket, motor, and engine names cleanly (case-sensitive so emails/URLs stay plain)
const DESIGNATED_NAME_RE =
  /\b(Agnipaksha|AGNIPAKSHA|Lakshya A3|Project HyPE|HyPE|L509)\b/g;

export type ScrambleTone =
  | "default"
  | "accent"
  | "brand"
  | "rocket"
  | "motor"
  | "engine";

export interface ScrambleSegment {
  text: string;
  tone?: ScrambleTone;
}

const TOKEN_TONE_MAP: Record<string, ScrambleTone> = {
  Agnipaksha: "brand",
  AGNIPAKSHA: "brand",
  "Lakshya A3": "rocket",
  L509: "motor",
  "Project HyPE": "engine",
  HyPE: "engine",
};

// Returns true when a character should cycle through random glyphs before settling
export function isScrambleableChar(char: string): boolean {
  return SCRAMBLEABLE_CHAR_RE.test(char);
}

// Strips *accent* syntax markers to produce a clean plain string for aria-label attributes
export function stripHeadingMarkup(raw: string): string {
  return raw.replace(/\*([^*]+)\*/g, "$1");
}

// Splits a heading string into accent (*word*), brand/vehicle, and default segments
export function parseHeadingSegments(
  input: string,
  defaultTone: ScrambleTone = "default"
): ScrambleSegment[] {
  const accentParts = input.split(/(\*[^*]+\*)/g);
  const result: ScrambleSegment[] = [];

  for (const part of accentParts) {
    if (!part) continue;
    if (part.startsWith("*") && part.endsWith("*")) {
      result.push({ text: part.slice(1, -1), tone: "accent" });
      continue;
    }

    if (defaultTone === "default") {
      const tokenParts = part.split(DESIGNATED_NAME_RE);
      for (const sub of tokenParts) {
        if (!sub) continue;
        result.push({
          text: sub,
          tone: TOKEN_TONE_MAP[sub] ?? "default",
        });
      }
    } else {
      result.push({ text: part, tone: defaultTone });
    }
  }

  return result;
}
