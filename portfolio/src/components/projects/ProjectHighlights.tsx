export default function ProjectHighlights({
  title,
  items,
}: Readonly<{
  title: string;
  items: string[];
}>) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((t) => (
          <li
            key={t}
            className="rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-3 text-sm text-zinc-800
                       dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
