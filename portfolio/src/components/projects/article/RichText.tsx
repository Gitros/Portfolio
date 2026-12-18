import type { ReactNode } from "react";

/** `kod`, **pogrubienie** albo [tekst](https://adres) */
const TOKEN = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

/** Zamienia prosty zapis z danych wpisu na elementy, bez parsera Markdown. */
export default function RichText({ text }: Readonly<{ text: string }>) {
  const parts: ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));

    if (m[1]) {
      parts.push(
        <code
          key={i}
          className="rounded-md bg-panel px-1.5 py-0.5 font-mono text-[0.88em] text-ink"
        >
          {m[1]}
        </code>,
      );
    } else if (m[2]) {
      parts.push(
        <strong key={i} className="font-bold">
          {m[2]}
        </strong>,
      );
    } else {
      const external = m[4].startsWith("http");
      parts.push(
        <a
          key={i}
          href={m[4]}
          className="link"
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {m[3]}
        </a>,
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <>{parts}</>;
}
