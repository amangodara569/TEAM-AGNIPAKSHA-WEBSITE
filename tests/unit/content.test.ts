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

// Projects content integrity across all four categories.
describe("projects content", () => {
  it("defines all four expected categories with valid /projects routes", () => {
    const ids = projectCategories.map((c) => c.id);
    expect(ids).toEqual(["rockets", "motors", "engines", "payload"]);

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
  it("defines page metadata and leadership section in membersContent", () => {
    expect(membersContent.meta.title).toContain("Members");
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
