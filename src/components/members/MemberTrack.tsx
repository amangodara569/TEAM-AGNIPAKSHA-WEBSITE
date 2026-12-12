"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { MemberCard } from "@/components/ui/MemberCard";
import type { Member } from "@/content/members";
import { gsap } from "@/lib/gsap";

interface MemberTrackProps {
  members: readonly Member[];
}

// Renders <= 5 cards as a grid on desktop, or > 5 cards as a pinned GSAP horizontal track
export function MemberTrack({ members }: MemberTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isHorizontalDesktop = members.length > 5;

  // Enable GSAP ScrollTrigger horizontal scroll only on desktop when there are more than 5 cards
  useGSAP(
    () => {
      if (!isHorizontalDesktop) return;
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const container = containerRef.current;
          const track = trackRef.current;
          if (!container || !track) return;

          // Recalculate horizontal travel distance dynamically whenever ScrollTrigger refreshes on resize
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - container.clientWidth);

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: container,
              pin: true,
              scrub: 1,
              // invalidateOnRefresh ensures x and end values recompute cleanly on viewport resize
              invalidateOnRefresh: true,
              end: () => `+=${getScrollDistance()}`,
            },
          });
        }
      );
    },
    { scope: containerRef, dependencies: [isHorizontalDesktop, members.length] }
  );

  if (!isHorizontalDesktop) {
    return (
      // Clip outer wrapper so horizontal touch scrolling stays contained inside the section
      <div className="min-w-0 overflow-x-clip">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3 xl:grid-cols-5">
          {members.map((member) => (
            <div
              key={member.id}
              className="member-stagger w-[min(18rem,78vw)] shrink-0 snap-start md:w-auto"
            >
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-w-0 overflow-x-clip">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-6 md:overflow-visible md:pb-0"
      >
        {members.map((member) => (
          <div
            key={member.id}
            className="member-stagger w-[min(18rem,78vw)] shrink-0 snap-start md:w-64"
          >
            <MemberCard member={member} />
          </div>
        ))}
      </div>
    </div>
  );
}
