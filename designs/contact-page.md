# contact-page.md — Contact Us (`/contact`) Structure

> Reference: `https://stesrocketry.in/contact-us/contacus` (structure only; "Get in touch" button omitted).

- **Page structure (top to bottom):**
  - Desktop (`>= lg`): 2-column split (`1.05fr` left / `1fr` right, `min-h-screen`).
  - Left panel: Full-height grayscale photo (`[Image: Contact photo]`) with bottom-to-top dark gradient overlay (`rgba(6,6,6,0.9) -> 0 60%`), bottom-aligned H1 statement and uppercase subline.
  - Right panel: `bg-bg`, vertically centered form container (`max-w-xl`), uppercase lede, 3-field form, and bottom contact metadata bar.
  - Mobile & tablet (`<= 960px` / `375`, `768`): 1-column stack with left photo panel on top (`min-h-[62vh]`) and form panel below.
- **Contact details block:**
  - `1px` top border (`border-border`), displays Phone, Email (`[Email]`), Location (`[Location]`), and Follow social links (`rel="noopener noreferrer"`). Copy-to-clipboard: **none**.
- **Form anatomy:**
  - 3 required fields: `Full name` (`text`), `Email address` (`email`), `Message` (`textarea`). Subject/Category select: **none**.
  - Underline-only inputs (`border-b border-border focus:border-text`, `rounded-none`, visible `<label>`).
  - Submit button: pill-shaped (`Button variant="secondary" size="lg" arrow`) with `idle`, `loading`, `success`, and `error` states.
- **Features & motion:**
  - `Reveal` fade/slide (`24px`, `500ms`, `120ms` stagger). Map / FAQ / extra cards: **none**.
  - **"Get in touch" button:** omitted on this page.
