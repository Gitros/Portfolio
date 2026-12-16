"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/i18n/locales";

export default function CopyEmail({
  email,
  locale,
}: Readonly<{ email: string; locale: Locale }>) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // brak dostępu do schowka: adres i tak jest widoczny obok
    }
  }

  const Icon = copied ? Check : Copy;
  const label = copied
    ? { pl: "Skopiowano", en: "Copied" }
    : { pl: "Kopiuj adres", en: "Copy address" };

  return (
    <button type="button" onClick={copy} className="btn-orange cursor-pointer">
      <Icon className="h-5 w-5" />
      <span aria-live="polite">{label[locale]}</span>
    </button>
  );
}
