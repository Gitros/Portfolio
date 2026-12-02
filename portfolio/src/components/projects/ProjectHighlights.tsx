import { Sparkles } from "lucide-react";

export default function ProjectHighlights({
  title,
  items,
}: Readonly<{
  title: string;
  items: string[];
}>) {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-accent-600 dark:text-accent-300" />
        <h3 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
          {title}
        </h3>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((t) => (
          <li
            key={t}
            className="rounded-2xl border border-stone-100 bg-stone-50 px-4 py-3 text-sm text-stone-800
                       dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200"
          >
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
