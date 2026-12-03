"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { MemberTrack } from "@/components/members/MemberTrack";
import { Container } from "@/components/ui/Container";
import { MemberCard } from "@/components/ui/MemberCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { membersContent } from "@/content/members";
import { gsap } from "@/lib/gsap";

// Client wrapper driving GSAP ScrollTrigger staggers and conditional >5 horizontal tracks
export function MembersView() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const { teamLeadSection, groups } = membersContent;

  // Animate headings and cards with ScrollTrigger while skipping motion for reduced-motion users
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".member-section")
          .forEach((section) => {
            const heading = section.querySelector(".member-heading");
            const cards = section.querySelectorAll(".member-stagger");

            if (heading) {
              gsap.from(heading, {
                opacity: 0,
                y: 24,
                duration: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 85%",
                  once: true,
                },
              });
            }

            if (cards.length > 0) {
              gsap.from(cards, {
                opacity: 0,
                y: 24,
                duration: 0.5,
                stagger: 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 80%",
                  once: true,
                },
              });
            }
          });
      });
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef}>
      <Section
        id={teamLeadSection.id}
        tone="base"
        className="member-section border-t border-border"
      >
        <Container>
          <div className="member-heading">
            <SectionHeading
              eyebrow={teamLeadSection.eyebrow}
              title={teamLeadSection.title}
            />
          </div>

          <div className="member-stagger">
            <MemberCard
              member={teamLeadSection.member}
              variant="featured"
              className="max-w-4xl"
            />
          </div>
        </Container>
      </Section>

      {groups.map((group) => (
        <Section
          key={group.id}
          id={group.id}
          tone="base"
          className="member-section border-t border-border"
        >
          <Container>
            <div className="member-heading">
              <SectionHeading eyebrow={group.eyebrow} title={group.title} />
            </div>

            <div className="space-y-8">
              <div className="member-stagger">
                <MemberCard
                  member={group.head}
                  variant="head"
                  className="max-w-3xl"
                />
              </div>

              <MemberTrack members={group.members} />
            </div>
          </Container>
        </Section>
      ))}
    </div>
  );
}
