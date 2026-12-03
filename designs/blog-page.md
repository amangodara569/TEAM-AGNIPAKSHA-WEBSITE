# blog-page.md — All Posts (`/blog`) Structure

> Reference: `https://stesrocketry.in/blog/blog` (structure only, no real brand text or photos).

- **Page structure (top to bottom):**
  1. `PageHeader`: back link (`Back to home`), breadcrumb/eyebrow (`[Team Name] / Journal`), H1 (`Notes from the *build*`), short subtitle.
  2. Index / TOC / Category filter tabs: **none** on live site.
  3. All 7 posts rendered on ONE page as `<Section id={slug}>` blocks separated by `1px` top border (`border-border`), `scroll-margin` below fixed `88px` navbar.
  4. Live site post IDs in order: `demogorgon`, `pratap`, `bose`, `recovery`, `raman`, `journey`, `payloads` (placeholder slugs: `post-1`..`post-7`).
- **Post section anatomy:**
  - Desktop (`>= md`): 2-column grid (`230px` sticky left metadata + `680px` right content column).
  - Left metadata: 2-digit index (`01`..`07`), category `Badge`, optional tag/year label.
  - Right body: H2 uppercase title + `PostBody` (paragraphs, subheadings, figure image + caption, optional stat blocks/lists/quotes).
- **Behavior & motion:**
  - Smooth scroll to `/blog#slug` with navbar offset (`scroll-padding-top: 6rem`), works on first load.
  - Scroll reveal (`Reveal`) on each post section (`opacity 0->1`, `y 24->0`, `500ms`, staggered `120ms`).
  - Bottom `Back to top` button (`#top`).
- **Mobile (`< md`):** 1-column stack; sticky metadata collapses into a horizontal row above the post title.
