"use client";

import { Fragment, useMemo } from "react";
import { useScrambleOnView } from "@/hooks/useScrambleOnView";
import {
  isScrambleableChar,
  parseHeadingSegments,
  type ScrambleSegment,
  type ScrambleTone,
} from "@/lib/heading-scramble";
import { cn } from "@/lib/utils";

interface ScrambleTextProps {
  // Plain text string (takes priority if title/segments are omitted)
  text?: string;
  // Raw heading markup supporting *accent word* markers and Agnipaksha brand coloring
  title?: string;
  // Single tone applied when passing plain `text`
  tone?: ScrambleTone;
  // Explicit pre-split segments
  segments?: readonly ScrambleSegment[];
  // Trigger right after load delay for above-the-fold headings
  immediate?: boolean;
  className?: string;
}

// Groups one segment's text into non-whitespace word tokens and space tokens for natural line wrap
function splitWordsAndSpaces(
  text: string,
  startOffset: number
): Array<{ isSpace: boolean; items: Array<{ char: string; index: number }> }> {
  const chunks: Array<{
    isSpace: boolean;
    items: Array<{ char: string; index: number }>;
  }> = [];
  const rawTokens = text.split(/(\s+)/);
  let cursor = startOffset;

  for (const token of rawTokens) {
    if (!token) continue;
    const isSpace = /^\s+$/.test(token);
    const items: Array<{ char: string; index: number }> = [];
    for (const char of token) {
      items.push({ char, index: cursor });
      cursor += 1;
    }
    chunks.push({ isSpace, items });
  }

  return chunks;
}

const TONE_CLASS_MAP: Partial<Record<ScrambleTone, string>> = {
  brand: "text-hero-brand",
  rocket: "text-vehicle-rocket",
  motor: "text-vehicle-motor",
  engine: "text-vehicle-engine",
};

// Renders a headline whose letters scramble in view and decode left-to-right with zero CLS
export function ScrambleText({
  text,
  title,
  tone = "default",
  segments,
  immediate = false,
  className,
}: ScrambleTextProps) {
  const resolvedSegments = useMemo<readonly ScrambleSegment[]>(() => {
    if (segments) return segments;
    if (title !== undefined) return parseHeadingSegments(title, tone);
    if (text !== undefined) return parseHeadingSegments(text, tone);
    return [];
  }, [segments, title, text, tone]);

  // Precompute segment word chunks and global character indices cleanly outside render
  const { targetChars, parsedSegments } = useMemo(() => {
    const charsList: string[] = [];
    const prepared = resolvedSegments.map((seg) => {
      const startOffset = charsList.length;
      charsList.push(...Array.from(seg.text));
      return {
        tone: seg.tone,
        chunks: splitWordsAndSpaces(seg.text, startOffset),
      };
    });
    return { targetChars: charsList, parsedSegments: prepared };
  }, [resolvedSegments]);

  const { ref, phase, chars, resolved } = useScrambleOnView(targetChars, {
    immediate,
  });

  // Only show pseudo-element scramble glyphs while primed or animating
  const showOverlay = phase === "primed" || phase === "animating";

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {parsedSegments.map((seg, segIdx) => {
        const content = seg.chunks.map((chunk, chunkIdx) => {
          if (chunk.isSpace) {
            return (
              <Fragment key={`s-${segIdx}-${chunkIdx}`}>
                {chunk.items.map((item) => item.char).join("")}
              </Fragment>
            );
          }

          return (
            // Keep each word unbreakable mid-word so line wrapping matches static text
            <span
              key={`w-${segIdx}-${chunkIdx}`}
              className="inline-block whitespace-nowrap"
            >
              {chunk.items.map(({ char, index }) => {
                // Spaces and punctuation (& . - , :) stay unscrambled at all times
                if (!isScrambleableChar(char)) {
                  return <Fragment key={index}>{char}</Fragment>;
                }

                const displayChar = chars[index] ?? char;
                const isResolved = resolved[index] ?? true;
                const useCellOverlay = showOverlay && displayChar !== char;

                return (
                  <span
                    key={index}
                    data-glyph={showOverlay ? displayChar : undefined}
                    data-resolved={showOverlay ? String(isResolved) : undefined}
                    className={cn(
                      "scramble-cell relative inline-block",
                      useCellOverlay && "is-scrambling"
                    )}
                  >
                    <span className={showOverlay ? "invisible" : undefined}>
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
          );
        });

        if (seg.tone === "accent") {
          return (
            <em key={segIdx} className="italic text-accent">
              {content}
            </em>
          );
        }

        const toneClass = seg.tone ? TONE_CLASS_MAP[seg.tone] : undefined;
        if (toneClass) {
          return (
            <span key={segIdx} className={toneClass}>
              {content}
            </span>
          );
        }

        return <Fragment key={segIdx}>{content}</Fragment>;
      })}
    </span>
  );
}
