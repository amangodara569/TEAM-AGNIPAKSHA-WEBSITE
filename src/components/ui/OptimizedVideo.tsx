"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play, Volume2, VolumeX } from "lucide-react";
import { ChemicalText } from "@/components/ui/ChemicalText";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { useMobileHints } from "@/hooks/useMobileHints";
import { cn } from "@/lib/utils";

interface OptimizedVideoProps {
  webmSrc?: string;
  mp4Src?: string;
  mobileWebmSrc?: string;
  mobileMp4Src?: string;
  posterSrc?: string;
  aspectRatio?: string;
  label: string;
  caption?: string;
  className?: string;
}

// Reusable video player that prevents CLS, pauses off-screen, and waits for a tap on mobile/Save-Data
export function OptimizedVideo({
  webmSrc,
  mp4Src,
  mobileWebmSrc,
  mobileMp4Src,
  posterSrc,
  aspectRatio = "21 / 8",
  label,
  caption,
  className,
}: OptimizedVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isMobileViewport, isCoarsePointer, isSaveData } = useMobileHints();
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Track whether at least 25% of the video container is visible in the viewport
  const [inView, setInView] = useState(false);

  // Require an explicit user tap before downloading/playing video on phones or Save-Data
  const [userTappedPlay, setUserTappedPlay] = useState(false);

  // Start muted so browsers allow scroll-based autoplay; user can unmute with one click
  const [isMuted, setIsMuted] = useState(true);

  const activeWebm =
    isMobileViewport && mobileWebmSrc ? mobileWebmSrc : webmSrc;
  const activeMp4 = isMobileViewport && mobileMp4Src ? mobileMp4Src : mp4Src;
  const hasVideo = Boolean(activeWebm || activeMp4);
  const requireTapToPlay = isMobileViewport || isCoarsePointer || isSaveData;
  const showPlayer =
    hasVideo && !prefersReducedMotion && (!requireTapToPlay || userTappedPlay);

  // Observe container visibility so video plays only when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !showPlayer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showPlayer]);

  // Play when visible and tab is active; pause when hidden or reduced motion is enabled
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showPlayer) return;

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
  }, [inView, prefersReducedMotion, showPlayer]);

  // Toggle audio on user click (browsers require a click gesture before unmuting)
  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
    }
  };

  // Start playback immediately after a mobile/Save-Data user taps the poster play button
  const handleTapPlay = () => {
    setUserTappedPlay(true);
    setInView(true);
  };

  return (
    <figure
      ref={containerRef}
      style={{ aspectRatio }}
      className={cn(
        "relative min-h-[220px] w-full overflow-hidden rounded-md bg-surface sm:min-h-0",
        className
      )}
    >
      {showPlayer ? (
        <video
          ref={videoRef}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          poster={posterSrc}
          aria-label={label}
          className="h-full w-full object-cover"
        >
          {activeWebm && <source src={activeWebm} type="video/webm" />}
          {activeMp4 && <source src={activeMp4} type="video/mp4" />}
        </video>
      ) : (
        <ImagePlaceholder
          label={label}
          src={posterSrc}
          sizes="100vw"
          fill
          className="rounded-none border-0"
        />
      )}

      <div
        aria-hidden="true"
        className="engine-overlay pointer-events-none absolute inset-0"
      />

      {/* Show a clear 44px+ Play button over the poster when mobile/Save-Data defers video load */}
      {hasVideo &&
        !prefersReducedMotion &&
        requireTapToPlay &&
        !userTappedPlay && (
          // Neutral border instead of orange border (was border-accent hover:bg-accent)
          <button
            type="button"
            onClick={handleTapPlay}
            aria-label={`Play video: ${label}`}
            className="absolute right-4 bottom-4 z-20 inline-flex min-h-[var(--touch-target)] items-center gap-2 rounded-full border border-border bg-bg/85 px-4 font-mono text-xs uppercase tracking-widest text-text transition-colors duration-200 hover:border-text hover:text-accent md:right-7 md:bottom-6"
          >
            <Play aria-hidden="true" className="h-4 w-4 text-accent" />
            <span>Play video</span>
          </button>
        )}

      {showPlayer && (
        // Neutral border instead of orange border (was hover:border-accent)
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!isMuted}
          aria-label={
            isMuted ? "Sound off, unmute video" : "Sound on, mute video"
          }
          className="absolute right-4 bottom-4 z-20 inline-flex min-h-[var(--touch-target)] items-center gap-2 rounded-full border border-border bg-bg/85 px-4 font-mono text-xs uppercase tracking-widest text-text transition-colors duration-200 hover:border-text hover:text-accent md:right-7 md:bottom-6"
        >
          {isMuted ? (
            <VolumeX aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Volume2 aria-hidden="true" className="h-4 w-4 text-accent" />
          )}
          <span>{isMuted ? "Sound off" : "Sound on"}</span>
        </button>
      )}

      {caption && (
        <figcaption className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-[60%] space-y-1 md:bottom-6 md:left-7 md:max-w-none">
          <span className="block font-display text-sm uppercase tracking-wide text-text sm:text-lg md:text-2xl">
            {label}
          </span>
          <span className="block font-mono text-[11px] uppercase tracking-widest text-accent sm:text-xs">
            <ChemicalText text={caption} />
          </span>
        </figcaption>
      )}
    </figure>
  );
}
