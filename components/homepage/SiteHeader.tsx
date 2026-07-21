"use client";

import Image from "next/image";
import { useState } from "react";
import { navigation } from "./content";
import { OffsetButton } from "./primitives";
import styles from "./homepage.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <a className={styles.logo} href="#top" aria-label="EzRewards home">
          <Image src="/figma/homepage/ezrewards-logo.svg" alt="EzRewards" width={158} height={26} priority />
        </a>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className={styles.headerCta}><OffsetButton href="#waitlist">Join the Waitlist</OffsetButton></div>
        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.srOnly}>Menu</span>
          <span /><span />
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
          <OffsetButton href="#waitlist">Join the Waitlist</OffsetButton>
        </nav>
      )}
    </header>
  );
}
