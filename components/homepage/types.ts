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
};

export type OffsetButtonProps = {
  href?: string;
  type?: "button" | "submit";
  children: React.ReactNode;
  variant?: "lime" | "paper";
  className?: string;
};
