import { Fragment } from "react";
import { BrandText } from "@/components/ui/BrandText";

// Props for the ChemicalText inline formatting helper
interface ChemicalTextProps {
  text: string;
}

// Splits text on Unicode subscript "₂" so fonts lacking U+2082 render a clean HTML <sub>2</sub>
export function ChemicalText({ text }: ChemicalTextProps) {
  // Delegate plain text directly to BrandText when no subscript character is present
  if (!text.includes("₂")) {
    return <BrandText text={text} />;
  }

  const parts = text.split("₂");

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {/* Insert an HTML subscript 2 between each split segment */}
          {index > 0 && <sub>2</sub>}
          <BrandText text={part} />
        </Fragment>
      ))}
    </>
  );
}
