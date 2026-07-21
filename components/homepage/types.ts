export type FeatureShowcaseProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  background: "lime" | "coral" | "purple";
  mediaSrc: string;
  mediaAlt: string;
  mediaSide: "left" | "right";
  tags?: string[];
  cta?: { label: string; href: string };
  decorations?: Array<{
    src: string;
    position: "topRight" | "bottomRight" | "bottomLeft";
    rotation: number;
  }>;
};

export type OffsetButtonProps = {
  href?: string;
  type?: "button" | "submit";
  children: React.ReactNode;
  variant?: "lime" | "paper" | "outline";
  className?: string;
};
