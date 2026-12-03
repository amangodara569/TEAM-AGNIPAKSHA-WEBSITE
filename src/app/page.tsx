import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/content/home";

export default function HomePage() {
  const { eyebrow, heading, placeholderLabel } = homeContent.setupPreview;

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-8 px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.75rem,8vw,7rem)] leading-none text-text">
          {heading}
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <ImagePlaceholder label={placeholderLabel} />
      </Reveal>
    </main>
  );
}
