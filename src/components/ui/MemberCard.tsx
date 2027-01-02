"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { IconLink } from "@/components/ui/IconLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { Member } from "@/content/members";
import { MOTION_EASE } from "@/lib/constants";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type MemberCardVariant = "featured" | "head" | "default";

const subscribeHover = (cb: () => void) => {
  const mql = window.matchMedia("(hover: hover)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

interface MemberCardProps {
  member: Member;
  variant?: MemberCardVariant;
  className?: string;
}

// Shared member card: static wide layout for featured/head, fast 3D-flipping card for default members
export function MemberCard({
  member,
  variant = "default",
  className,
}: MemberCardProps) {
  const isWide = variant === "featured" || variant === "head";
  const isHead = variant === "head";

  const cardRef = useRef<HTMLDivElement>(null);

  // Track whether the 3D card is currently showing its back face
  const [flipped, setFlipped] = useState(false);

  // Only enable Framer Motion hover bulge on devices with a real mouse/hover pointer
  const canHover = useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia("(hover: hover)").matches,
    () => false
  );

  // Rotate the card 180deg on the Y-axis using GSAP whenever flipped state changes (fast 0.35s)
  useGSAP(
    () => {
      if (isWide) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      gsap.to(".flip-inner", {
        rotateY: flipped ? 180 : 0,
        duration: reduced ? 0 : 0.35,
        ease: "power2.inOut",
      });
    },
    { scope: cardRef, dependencies: [flipped, isWide] }
  );

  // Toggle between front and back faces
  const toggleFlip = () => setFlipped((prev) => !prev);

  // Allow keyboard users to flip the card with Enter or Space
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  if (isWide) {
    return (
      <Card
        variant="interactive"
        className={cn(
          "group h-full grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center",
          // Soft accent tint without orange box outline (was border-accent/50)
          isHead && "bg-accent-soft",
          className
        )}
      >
        <div className="overflow-hidden rounded-md md:col-span-4">
          <div className="hover-zoom-target">
            <ImagePlaceholder
              label={member.name}
              src={member.photoSrc}
              alt={member.name}
              aspectRatio="4 / 5"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>

        <div className="space-y-3 md:col-span-8">
          <Badge tone="accent">{member.role}</Badge>
          <h3
            className={cn(
              "font-display uppercase tracking-wide text-text",
              variant === "featured"
                ? "text-2xl md:text-3xl"
                : "text-xl md:text-2xl"
            )}
          >
            {member.name}
          </h3>
          <p className="max-w-prose text-sm leading-relaxed text-muted">
            {member.bio}
          </p>
          {/* Render available contact/social links for Team Lead and Department Heads */}
          {member.linkedinUrl || member.instagramUrl || member.email ? (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {member.linkedinUrl && (
                <IconLink href={member.linkedinUrl} label="LinkedIn" />
              )}
              {member.instagramUrl && (
                <IconLink href={member.instagramUrl} label="Instagram" />
              )}
              {member.email && (
                <IconLink
                  href={`mailto:${member.email}`}
                  label="Email"
                  icon={<Mail aria-hidden="true" className="h-4 w-4" />}
                />
              )}
            </div>
          ) : (
            <span className="inline-block pt-2 font-mono text-xs uppercase tracking-widest text-muted">
              [LinkedIn]
            </span>
          )}
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      tabIndex={0}
      aria-label={`${member.name}, Batch ${member.batch}. Press Enter to flip card.`}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      whileHover={canHover && !flipped ? { scale: 1.04 } : undefined}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className={cn(
        "perspective-1000 h-full cursor-pointer select-none focus-visible:outline-none",
        className
      )}
    >
      {/* Inner 3D container preserves front and back faces during Y-axis rotation */}
      <div
        className={cn(
          "flip-inner preserve-3d relative h-full transition-shadow duration-200",
          !flipped && "member-hover-glow"
        )}
      >
        <Card className="backface-hidden flex h-full flex-col justify-between gap-4">
          <div>
            <div className="mb-4 overflow-hidden rounded-md">
              <ImagePlaceholder
                label={member.name}
                src={member.photoSrc}
                alt={member.name}
                aspectRatio="4 / 5"
                sizes="(max-width: 768px) 288px, 260px"
              />
            </div>
            <h3 className="font-display text-sm uppercase tracking-wide text-text">
              {member.name}
            </h3>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-muted">
              Batch <span className="text-accent">{member.batch}</span>
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Click to connect
          </span>
        </Card>

        <Card className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between bg-surface">
          <div className="space-y-1.5">
            <Badge tone="accent">{member.role}</Badge>
            <h3 className="font-display text-base uppercase tracking-wide text-text">
              {member.name}
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Batch {member.batch}
            </p>
          </div>

          {/* Stop click propagation on back-face links so clicking opens the link instead of flipping */}
          <div className="flex flex-col items-start gap-4">
            {member.linkedinUrl && (
              <IconLink
                href={member.linkedinUrl}
                label="LinkedIn"
                onClick={(e) => e.stopPropagation()}
              />
            )}
            {member.instagramUrl && (
              <IconLink
                href={member.instagramUrl}
                label="Instagram"
                onClick={(e) => e.stopPropagation()}
              />
            )}
            {member.email && (
              <IconLink
                href={`mailto:${member.email}`}
                label="Email"
                icon={<Mail aria-hidden="true" className="h-4 w-4" />}
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </div>

          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Click card to flip back
          </span>
        </Card>
      </div>
    </motion.div>
  );
}
