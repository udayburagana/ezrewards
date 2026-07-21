"use client";

import { useRef, useState } from "react";
import { OffsetButton } from "./primitives";
import styles from "./homepage.module.css";

type Fields = { fullName: string; email: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EarlyAccessForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values: Fields = {
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
    };
    const next: Errors = {};
    if (!values.fullName) next.fullName = "Enter your full name.";
    if (!values.email) next.email = "Enter your work email.";
    else if (!emailPattern.test(values.email)) next.email = "Enter a valid work email.";
    setErrors(next);
    const first = (Object.keys(next)[0] as keyof Fields | undefined);
    if (first) {
      ({ fullName: fullNameRef, email: emailRef }[first]).current?.focus();
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={`${styles.formCard} ${styles.formSuccess}`} role="status">
        <span>Early access</span>
        <h3>You&apos;re on the early access list.</h3>
        <p>Thanks for sharing your details. We&apos;ll be in touch when a place becomes available.</p>
      </div>
    );
  }

  return (
    <form className={styles.formCard} onSubmit={submit} noValidate>
      <FormField ref={fullNameRef} name="fullName" label="Full name" hint="Your first and last name." error={errors.fullName} />
      <FormField ref={emailRef} name="email" label="Work email" type="email" hint="Use the email you use at work." error={errors.email} compactHint />
      <div className={styles.formFooter}>
        <p className={styles.consent}>By joining, you agree that EzRewards may use these details to contact you about early access.</p>
        <OffsetButton type="submit">Continue</OffsetButton>
      </div>
    </form>
  );
}

function FormField({ name, label, hint, error, type = "text", compactHint = false, ref }: { name: string; label: string; hint: string; error?: string; type?: string; compactHint?: boolean; ref: React.Ref<HTMLInputElement> }) {
  const errorId = `${name}-error`;
  return (
    <div className={`${styles.field} ${compactHint ? styles.fieldCompactHint : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input ref={ref} id={name} name={name} type={type} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      <p id={error ? errorId : undefined} className={error ? styles.fieldError : styles.fieldHint}>{error ?? hint}</p>
    </div>
  );
}
