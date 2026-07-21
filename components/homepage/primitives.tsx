import Image from "next/image";
import type { OffsetButtonProps } from "./types";
import styles from "./homepage.module.css";

function cx(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(" ");
}

export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx(styles.pageContainer, className)}>{children}</div>;
}

export function SectionEyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={cx(styles.eyebrow, light && styles.eyebrowLight)}>{children}</p>;
}

export function OffsetButton({ href, children, type = "button", variant = "lime", className }: OffsetButtonProps) {
  const classes = cx(
    styles.offsetButton,
    variant === "paper" && styles.paperButton,
    variant === "outline" && styles.outlineButton,
    className,
  );
  return href ? (
    <a className={classes} data-variant={variant} href={href}>{children}</a>
  ) : (
    <button className={classes} type={type}>{children}</button>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={`${styles.offsetButton} ${styles.outlineButton} ${styles.arrowLink}`} data-variant="outline" href={href}>
      <span>{children}</span>
      <Image src="/figma/homepage/arrow-up-right.svg" alt="" width={24} height={24} />
    </a>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return <span className={styles.pill}>{children}</span>;
}

export function OffsetCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <article className={cx(styles.offsetCard, className)}>{children}</article>;
}

export function ProductPreview({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cx(styles.productPreview, className)}>
      <Image src={src} alt={alt} width={1280} height={720} sizes="(max-width: 768px) 90vw, 50vw" />
    </div>
  );
}
