import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutFaq } from "@/components/home/AboutFaq";
import { CtaBand } from "@/components/home/CtaBand";
import { EngineShowcase } from "@/components/home/EngineShowcase";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { MissionVision } from "@/components/home/MissionVision";
import { Outreach } from "@/components/home/Outreach";
import { SponsorPitch } from "@/components/home/SponsorPitch";
import { Subsystems } from "@/components/home/Subsystems";
import { homeContent } from "@/content/home";

// Home page section components render content and expected anchors without crashing.
describe("Home sections", () => {
  it("renders Hero with main heading and Explore/Scroll anchor links", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(homeContent.hero.ctaLabel, "i") })).toHaveAttribute("href", "#log");
    expect(screen.getByRole("link", { name: new RegExp(homeContent.hero.scrollAriaLabel, "i") })).toHaveAttribute("href", "#mission");
  });

  it("renders MissionVision, Journal, EngineShowcase, and Subsystems", () => {
    render(
      <>
        <MissionVision />
        <Journal />
        <EngineShowcase />
        <Subsystems />
      </>
    );

    expect(screen.getByText(homeContent.journal.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(homeContent.journal.allPostsLabel, "i") })).toHaveAttribute("href", "/blog");
    expect(screen.getByText(homeContent.subsystems.eyebrow)).toBeInTheDocument();
  });

  it("renders SponsorPitch, Outreach, AboutFaq, and CtaBand", () => {
    render(
      <>
        <SponsorPitch />
        <Outreach />
        <AboutFaq />
        <CtaBand />
      </>
    );

    expect(screen.getByText(homeContent.sponsorPitch.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(homeContent.outreach.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(homeContent.aboutFaq.eyebrow, { selector: "span" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /about agnipaksha rocketry/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(homeContent.ctaBand.ctaLabel, "i") })).toHaveAttribute("href", "/contact");
  });
});
