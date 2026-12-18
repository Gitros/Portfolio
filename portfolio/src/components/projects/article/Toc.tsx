"use client";

import { useEffect, useState } from "react";

/** Spis treści wpisu; podświetla sekcję, którą właśnie się czyta. */
export default function Toc({
  title,
  items,
}: Readonly<{ title: string; items: { id: string; label: string }[] }>) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);

    // aktywna jest ostatnia sekcja, której początek minął górną część ekranu
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sections[0]?.id;
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label={title}>
      <p className="text-sm font-bold uppercase tracking-wider text-soft">{title}</p>
      <ol className="mt-4 border-l-2 border-line">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-[0.9375rem] leading-snug transition-colors ${
                  isActive
                    ? "border-orange font-bold text-ink"
                    : "border-transparent text-soft hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
