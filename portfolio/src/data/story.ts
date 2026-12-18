/**
 * Wpis w stylu bloga na podstronie projektu.
 * W tekstach działa prosty zapis: `kod`, **pogrubienie** i [link](https://...).
 */

export type Localized = { pl: string; en: string };

export type StoryBlock =
  | { type: "p"; text: Localized }
  | { type: "quote"; text: Localized }
  | { type: "list"; items: { pl: string[]; en: string[] } }
  /** fragment prawdziwego kodu z repozytorium */
  | {
      type: "code";
      lang: "csharp" | "typescript" | "tsx" | "sql" | "json" | "bash";
      file: string;
      code: string;
      caption?: Localized;
    }
  /** zrzuty projektu (project.gallery) w tym miejscu tekstu */
  | { type: "gallery" };

export type StorySection = {
  id: string;
  title: Localized;
  blocks: StoryBlock[];
};

export type ProjectStory = {
  headline: Localized;
  lede: Localized;
  year: string;
  role: Localized;
  sections: StorySection[];
};

/** Czas czytania: około 200 słów na minutę, kod liczony jak tekst. */
export function readingMinutes(story: ProjectStory, locale: "pl" | "en"): number {
  let words = 0;
  const count = (s: string) => (words += s.split(/\s+/).filter(Boolean).length);

  for (const section of story.sections) {
    count(section.title[locale]);
    for (const b of section.blocks) {
      if (b.type === "p" || b.type === "quote") count(b.text[locale]);
      else if (b.type === "list") b.items[locale].forEach(count);
      else if (b.type === "code") count(b.code);
    }
  }
  return Math.max(1, Math.round(words / 200));
}
