"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { cn } from "@/lib/utils";

interface OptimizedVideoProps {
  webmSrc?: string;
  mp4Src?: string;
  posterSrc?: string;
  aspectRatio?: string;
  label: string;
  caption?: string;
  className?: string;
}

// Reusable video player that prevents CLS, pauses off-screen/hidden, and falls back to a placeholder
export function OptimizedVideo({
  webmSrc,
  mp4Src,
  posterSrc,
  aspectRatio = "21 / 8",
  label,
  caption,
  className,
}: OptimizedVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Track whether at least 25% of the video container is visible in the viewport
  const [inView, setInView] = useState(false);

  const hasVideo = Boolean(webmSrc || mp4Src);

  // Observe container visibility so video plays only when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !hasVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideo]);

  // Play when visible and tab is active; pause when hidden or reduced motion is enabled
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    const syncPlayback = () => {
      if (prefersReducedMotion || document.hidden || !inView) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [hasVideo, inView, prefersReducedMotion]);

  return (
    <figure
      ref={containerRef}
      style={{ aspectRatio }}
      className={cn(
        "relative w-full overflow-hidden border border-border bg-bg",
        className
      )}
    >
      {hasVideo && !prefersReducedMotion ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={posterSrc}
          aria-label={label}
          className="h-full w-full object-cover"
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          {mp4Src && <source src={mp4Src} type="video/mp4" />}
        </video>
      ) : (
        <ImagePlaceholder
          label={label}
          src={posterSrc}
          fill
          className="rounded-none border-0"
        />
      )}

      <div
        aria-hidden="true"
        className="engine-overlay pointer-events-none absolute inset-0"
      />

      {caption && (
        <figcaption className="pointer-events-none absolute bottom-5 left-6 z-10 space-y-1.5 md:bottom-6 md:left-7">
          <span className="block font-display text-lg uppercase tracking-wide text-text md:text-2xl">
            {label}
          </span>
          <span className="block font-mono text-xs uppercase tracking-widest text-accent">
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
