import { getSingletonHighlighter } from "shiki";
import type { Localized, StoryBlock } from "@/data/story";
import type { Locale } from "@/i18n/locales";
import RichText from "./RichText";

type CodeBlockData = Extract<StoryBlock, { type: "code" }>;

const THEME = "github-dark-default";

/**
 * Kod kolorowany przy budowaniu strony (komponent serwerowy), więc w przeglądarce
 * nie ładuje się żaden JavaScript do podświetlania składni.
 */
export default async function CodeBlock({
  block,
  locale,
}: Readonly<{ block: CodeBlockData; locale: Locale }>) {
  const highlighter = await getSingletonHighlighter({
    themes: [THEME],
    langs: ["csharp", "typescript", "tsx", "sql", "json", "bash"],
  });
  const html = highlighter.codeToHtml(block.code.trim(), {
    lang: block.lang,
    theme: THEME,
  });

  return (
    <figure className="my-9 lg:-mx-6">
      <div className="overflow-hidden border-4 border-coal bg-[#160c29] shadow-[0_0_0_3px_var(--gutter),7px_7px_0_3px_var(--drop)]">
        <div className="flex items-center gap-3 border-b-4 border-coal bg-[#ff9233] px-4 py-2">
          <span className="truncate font-mono text-[0.8125rem] font-bold text-coal">
            {block.file}
          </span>
        </div>
        <div
          className="overflow-x-auto [color-scheme:dark] px-5 py-4 font-mono text-[0.875rem] leading-relaxed [&_pre]:w-max [&_pre]:min-w-full [&_pre]:!bg-transparent"
          // HTML pochodzi z shiki i z kodu zapisanego w repozytorium portfolio, nie od użytkownika
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      {block.caption && <Caption text={block.caption} locale={locale} />}
    </figure>
  );
}

function Caption({ text, locale }: Readonly<{ text: Localized; locale: Locale }>) {
  return (
    <figcaption className="mt-6 text-[0.9375rem] text-soft">
      <RichText text={text[locale]} />
    </figcaption>
  );
}
