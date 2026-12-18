"use client";

import { useEffect, useRef } from "react";

/** Pomarańczowy pasek u góry ekranu: ile wpisu już przeczytano. */
export default function ReadingProgress({ targetId }: Readonly<{ targetId: string }>) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div data-reading-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1">
      <div
        ref={bar}
        className="h-full origin-left bg-orange"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
