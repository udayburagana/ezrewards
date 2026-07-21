import type { FeatureShowcaseProps } from "./types";

export const navigation = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export const problemCards = [
  { title: "Scattered Recognition", description: "Wins disappear in chats." },
  { title: "Rewards are manual", description: "Spreadsheets shouldn’t decide rewards." },
  { title: "Visibility is limited", description: "If you can’t measure culture, you can’t improve it." },
];

export const loopCards = [
  { number: "01", title: "Recognize", description: "Say it", rotation: -3 },
  { number: "02", title: "Celebrate", description: "Share it", rotation: 3 },
  { number: "03", title: "Reward", description: "Make it count", rotation: -3 },
  { number: "04", title: "Redeem", description: "Choose something good", rotation: 3 },
  { number: "05", title: "Understand", description: "Learn from it", rotation: -3 },
];

export const featureShowcases: FeatureShowcaseProps[] = [
  {
    id: "product",
    eyebrow: "Recognition",
    title: "Make everyday wins part of company culture.",
    description:
      "Give specific appreciation, connect it to shared values, and make meaningful work visible across the company.",
    background: "lime",
    mediaSrc: "/figma/homepage/recognition-feed.png",
    mediaAlt: "EzRewards recognition feed",
    mediaSide: "right",
    tags: ["Ownership", "Empathy", "Craft"],
    decorations: [
      {
        src: "/figma/homepage/recognition-decoration-top-right.svg",
        position: "topRight",
        rotation: -18.58,
      },
      {
        src: "/figma/homepage/recognition-decoration-bottom-right.svg",
        position: "bottomRight",
        rotation: -53.83,
      },
      {
        src: "/figma/homepage/recognition-decoration-bottom-left.svg",
        position: "bottomLeft",
        rotation: 0,
      },
    ],
  },
  {
    id: "pricing",
    eyebrow: "Rewards + Wallet",
    title: "Reward freely. Stay in control.",
    description:
      "Create a catalogue people actually want while keeping budgets, balances, and approvals clear.",
    background: "coral",
    mediaSrc: "/figma/homepage/reward-wallet.png",
    mediaAlt: "EzRewards catalogue and wallet",
    mediaSide: "left",
  },
  {
    id: "reports",
    eyebrow: "Reports + AI",
    title: "Ask what changed. Know what matters.",
    description:
      "Turn participation signals into useful answers without losing sight of the underlying report.",
    background: "purple",
    mediaSrc: "/figma/homepage/participation-report.png",
    mediaAlt: "EzRewards participation report and AI answer",
    mediaSide: "right",
    cta: { label: "Ask a plain-language question →", href: "#waitlist" },
  },
];

export const audienceCards = [
  { title: "HR + People", description: "Shape culture without chasing five tools.", color: "lime", icon: "/figma/homepage/audience-hr-people.svg" },
  { title: "Founders", description: "See the signals behind the sentiment.", color: "coral", icon: "/figma/homepage/audience-founders.svg" },
  { title: "Operations", description: "Keep the moving parts under control.", color: "teal", icon: "/figma/homepage/audience-operations.svg" },
  { title: "Admins", description: "Run the everyday work with clarity.", color: "purple", icon: "/figma/homepage/audience-admins.svg" },
];
