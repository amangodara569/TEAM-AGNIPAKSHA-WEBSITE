import type { Metadata } from "next";
import { MembersView } from "@/components/members/MembersView";
import { PageHeader } from "@/components/ui/PageHeader";
import { membersContent } from "@/content/members";

export const metadata: Metadata = {
  title: membersContent.meta.title,
  description: membersContent.meta.description,
  alternates: { canonical: "/members" },
};

// Members page rendering PageHeader and the GSAP-animated MembersView
export default function MembersPage() {
  const { header } = membersContent;

  return (
    <main>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        backHref={header.backHref}
        backLabel={header.backLabel}
      />
      <MembersView />
    </main>
  );
}
