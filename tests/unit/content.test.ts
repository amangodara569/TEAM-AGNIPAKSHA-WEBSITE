import { describe, expect, it } from "vitest";
import { contactContent } from "@/content/contact";
import { homeContent } from "@/content/home";
import { membersContent } from "@/content/members";
import { getPosts } from "@/content/posts";
import { projectCategories, projectItems } from "@/content/projects";
import { sponsorsContent } from "@/content/sponsors";

// Blog posts content integrity and uniqueness checks.
describe("posts content", () => {
  it("returns all posts with required metadata and non-empty body blocks", () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
      expect(post.slug.trim().length).toBeGreaterThan(0);
      expect(post.title.trim().length).toBeGreaterThan(0);
      expect(post.category.trim().length).toBeGreaterThan(0);
      expect(post.excerpt.trim().length).toBeGreaterThan(0);
      expect(post.body.length).toBeGreaterThan(0);
    }
  });

  it("has unique slugs and unique post numbers", () => {
    const posts = getPosts();
    const slugs = posts.map((p) => p.slug);
    const numbers = posts.map((p) => p.number);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(numbers).size).toBe(numbers.length);
  });
});

// Projects content integrity across all three active categories.
describe("projects content", () => {
  it("defines all three expected categories with valid /projects routes", () => {
    const ids = projectCategories.map((c) => c.id);
    expect(ids).toEqual(["rockets", "motors", "engines"]);

    for (const category of projectCategories) {
      expect(category.href.startsWith("/projects")).toBe(true);
    }
  });

  it("has unique project ids and slugs mapped to valid categories", () => {
    const validCategories = new Set(projectCategories.map((c) => c.id));
    const ids = projectItems.map((item) => item.id);
    const slugs = projectItems.map((item) => item.slug);

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const item of projectItems) {
      expect(validCategories.has(item.category)).toBe(true);
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.specs.length).toBeGreaterThan(0);
    }
  });

  it("defines category subtitles for rockets, motors, and engines", () => {
    const byId = Object.fromEntries(
      projectCategories.map((category) => [category.id, category])
    );

    expect(byId.rockets.subtitle).toBe(
      "Design, integration and development of experimental launch vehicles, bringing together structures, aerodynamics, propulsion, avionics, recovery systems and flight simulation."
    );
    expect(byId.motors.subtitle).toBe(
      "Development of student-designed solid rocket motors, focusing on propulsion architecture, motor integration, performance analysis and experimental validation for competitive rocketry."
    );
    expect(byId.engines.subtitle).toBe(
      "Research, design and development of advanced rocket propulsion systems, from hybrid engine development and competition testing to next-generation liquid propulsion technologies."
    );
  });

  it("defines Project HyPE specs including Paraffin / N₂O propellants", () => {
    const hype = projectItems.find((item) => item.slug === "project-hype");

    expect(hype).toBeDefined();
    expect(hype?.category).toBe("engines");
    expect(hype?.name).toBe("Project HyPE");
    expect(hype?.status).toBe("Competition tested");
    expect(hype?.specs).toEqual([
      { label: "Propellants", value: "Paraffin / N₂O" },
      { label: "Peak thrust", value: "7.12", unit: "kN" },
      { label: "Burn time", value: "15", unit: "s" },
    ]);
    expect(hype?.highlights.length).toBeGreaterThanOrEqual(2);
  });
});

// Homepage propulsion showcase, sponsor pitch, and outreach copy checks.
describe("home copy content", () => {
  it("defines 2 engine showcase cards (7.12 and 6.31 kN) with matching spec rows and achievementHighlight", () => {
    const { engineShowcase } = homeContent;
    const expectedSpecLabels = ["Burn time", "Role", "Build", "Alloy"];

    expect(engineShowcase.video.propellants).toBe(
      "Paraffin and ASA / N₂O hybrid"
    );
    expect(engineShowcase.achievementHighlight).toContain("Project HyPE");
    expect(engineShowcase.achievementHighlight).toContain("L509");

    expect(engineShowcase.cards).toHaveLength(2);
    expect(engineShowcase.cards.map((card) => card.peakThrust)).toEqual([
      7.12, 6.31,
    ]);

    for (const card of engineShowcase.cards) {
      expect(card.specs.map((spec) => spec.label)).toEqual(expectedSpecLabels);
      for (const spec of card.specs) {
        expect(spec.value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("defines sponsor pitch subtitle and shares its 4 benefit cards with sponsorsContent", () => {
    expect(homeContent.sponsorPitch.subtitle).toBe(
      "Building aerospace capabilities through research, innovation and competition."
    );
    expect(homeContent.sponsorPitch.cards).toHaveLength(4);
    expect(sponsorsContent.join.benefits).toEqual(
      homeContent.sponsorPitch.cards
    );
    expect(sponsorsContent.join.subtitle).toContain(
      "Building partnerships that advance experimental rocketry"
    );
  });

  it("defines 3 outreach items with titles and descriptions", () => {
    expect(homeContent.outreach.items).toHaveLength(3);
    expect(homeContent.outreach.items.map((item) => item.title)).toEqual([
      "Junior high schools",
      "STEM events",
      "Recruitment drives",
    ]);

    for (const item of homeContent.outreach.items) {
      expect(item.body.trim().length).toBeGreaterThan(0);
    }
  });
});

// Mission Log rows must link to a project that exists, or to the home engine section.
describe("mission log content", () => {
  it("links every row to a real target", () => {
    const targets = new Set([
      "#engine",
      ...projectItems.map((item) => {
        const category = projectCategories.find((c) => c.id === item.category);
        return `${category?.href}#${item.slug}`;
      }),
    ]);
    for (const row of homeContent.missionLog.rows) {
      expect(targets).toContain(row.href);
    }
  });
});

// Other static content modules expose required metadata and labels.
describe("members, sponsors, and contact content", () => {
  it("defines page metadata, intro subtitle, and leadership section in membersContent", () => {
    expect(membersContent.meta.title).toContain("Members");
    expect(membersContent.header.subtitle).toBe(
      "Meet the engineers behind our projects. Our team brings together diverse technical disciplines, combining research, design, simulation, manufacturing and testing to develop advanced experimental rocketry systems."
    );
    expect(membersContent.teamLeadSection.member.name.length).toBeGreaterThan(0);
  });

  it("defines sponsor tiers with unique ids", () => {
    const tierIds = sponsorsContent.tiers.map((t) => t.id);
    expect(tierIds.length).toBeGreaterThan(0);
    expect(new Set(tierIds).size).toBe(tierIds.length);
  });

  it("defines contact form labels and validation messages", () => {
    expect(contactContent.form.submitLabel.length).toBeGreaterThan(0);
    expect(contactContent.form.validation.nameRequired.length).toBeGreaterThan(0);
    expect(contactContent.form.validation.emailInvalid.length).toBeGreaterThan(0);
    expect(contactContent.form.validation.messageRequired.length).toBeGreaterThan(0);
  });
});
