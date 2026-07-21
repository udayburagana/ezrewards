"use client";

import Image from "next/image";
import { useState } from "react";
import { navigation } from "./content";
import styles from "./homepage.module.css";

export function FooterSignup() {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("footerEmail") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) return <p className={styles.footerStatus} role="status">Thanks &mdash; you&apos;re on the list.</p>;
  return (
    <form className={styles.footerSignup} onSubmit={submit} noValidate>
      <div className={styles.footerFields}>
        <label className={styles.srOnly} htmlFor="footerEmail">Email address</label>
        <input id="footerEmail" name="footerEmail" type="email" placeholder="Enter your work email address" aria-invalid={Boolean(error)} />
        <button type="submit">Join the Waitlist</button>
      </div>
      {error && <p className={styles.footerError}>{error}</p>}
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTitle}><strong>EZREWARDS</strong><div /></div>
      <div className={styles.footerMain}>
        <div className={styles.footerIntro}>
          <Image src="/figma/homepage/brand-mark.svg" alt="" width={36} height={26} />
          <p>Recognize contributions, reward people, manage<br className={styles.desktopBreak} /> redemptions, and understand appreciation across teams.</p>
          <div><p>Liked what you saw? Join our wait list to be an early bird.</p><FooterSignup /></div>
        </div>
        <nav className={styles.footerNav} aria-label="Footer navigation">
          <div>{navigation.filter((_, i) => i % 2 === 0).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="#waitlist">Join the Waitlist</a></div>
          <div>{navigation.filter((_, i) => i % 2 === 1).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="mailto:hello@ezrewards.example">Contact</a></div>
        </nav>
      </div>
      <div className={styles.footerBottom}><div /><p>An Evolutyz product</p></div>
    </footer>
  );
}
