import { Fragment } from "react";

// Match team name and designated vehicle/motor/engine names (longest match first; case-sensitive so URLs/emails stay plain)
const DESIGNATED_TOKEN_RE =
  /\b(Agnipaksha|AGNIPAKSHA|Lakshya A3|Project HyPE|HyPE|L509)\b/g;

// Universal designated color token class per named entity across the site
const DESIGNATED_COLOR_CLASS: Record<string, string> = {
  Agnipaksha: "text-hero-brand",
  AGNIPAKSHA: "text-hero-brand",
  "Lakshya A3": "text-vehicle-rocket",
  L509: "text-vehicle-motor",
  "Project HyPE": "text-vehicle-engine",
  HyPE: "text-vehicle-engine",
};

// Props for the BrandText inline formatting helper
interface BrandTextProps {
  text: string;
}

// Applies consistent designated colors wherever Agnipaksha, rocket, motor, or engine names appear
export function BrandText({ text }: BrandTextProps) {
  // Fast exit when none of the tracked keywords appear in the string
  if (
    !text.includes("Agnipaksha") &&
    !text.includes("AGNIPAKSHA") &&
    !text.includes("Lakshya A3") &&
    !text.includes("HyPE") &&
    !text.includes("L509")
  ) {
    return <>{text}</>;
  }

  const parts = text.split(DESIGNATED_TOKEN_RE);

  return (
    <>
      {parts.map((part, index) => {
        const colorClass = DESIGNATED_COLOR_CLASS[part];
        return colorClass ? (
          <span key={index} className={colorClass}>
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        );
      })}
    </>
  );
}
