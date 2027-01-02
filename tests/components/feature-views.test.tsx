import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee as HomeMarquee } from "@/components/home/Marquee";
import { MissionLog } from "@/components/home/MissionLog";
import { Subsystems } from "@/components/home/Subsystems";
import { MembersView } from "@/components/members/MembersView";
import { ProjectsShell } from "@/components/projects/ProjectsShell";
import { MemberCard } from "@/components/ui/MemberCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostBody } from "@/components/ui/PostBody";
import { homeContent } from "@/content/home";
import { membersContent } from "@/content/members";
import { getPosts } from "@/content/posts";

// Inner-page shared UI components (PageHeader, PostBody, MemberCard).
describe("PageHeader, PostBody, and MemberCard", () => {
  it("renders PageHeader with accented title, eyebrow, and back link", () => {
    render(
      <PageHeader
        eyebrow="Team / Journal"
        title="Mission *Log*"
        subtitle="Notes from builds"
      />
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Mission Log");
    expect(screen.getByRole("link", { name: /Back to home/i })).toHaveAttribute("href", "/");
  });

  it("renders all PostBody block types from posts content", () => {
    const posts = getPosts();
    const allBlocks = posts.flatMap((p) => p.body);
    render(<PostBody blocks={allBlocks} />);

    expect(screen.getByText("[Subheading 1]")).toBeInTheDocument();
    expect(screen.getByText("[Quote text]")).toBeInTheDocument();
    expect(screen.getByText("[List item 1]")).toBeInTheDocument();
  });

  it("renders MemberCard in both featured and default variants", () => {
    const lead = membersContent.teamLeadSection.member;
    const { rerender } = render(<MemberCard member={lead} variant="featured" />);
    expect(screen.getByRole("heading", { name: lead.name })).toBeInTheDocument();

    const regular = membersContent.groups[0].members[0];
    rerender(<MemberCard member={regular} variant="default" />);
    expect(screen.getAllByText(regular.name).length).toBeGreaterThan(0);
  });
});

// Feature views: MissionLog, Home Marquee, Subsystems tabs, MembersView, and ProjectsShell.
describe("Feature views and interactive panels", () => {
  it("renders MissionLog rows and Home Marquee", () => {
    render(
      <>
        <HomeMarquee />
        <MissionLog />
      </>
    );

    expect(screen.getByText(homeContent.missionLog.eyebrow)).toBeInTheDocument();
    expect(
      screen.getAllByText(
        (_, node) =>
          node?.tagName === "SPAN" &&
          node.textContent === homeContent.marquee[0].caption
      ).length
    ).toBeGreaterThan(0);
  });

  it("opens and closes a Subsystems tab panel via click and Escape", () => {
    render(<Subsystems />);

    fireEvent.click(screen.getByRole("button", { name: /Propulsion/i }));
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
  });

  it("renders MembersView and ProjectsShell", () => {
    const { rerender } = render(<MembersView />);
    expect(screen.getByRole("heading", { level: 2, name: /Team lead/i })).toBeInTheDocument();

    rerender(<ProjectsShell category="rockets" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Rockets");
  });
});
