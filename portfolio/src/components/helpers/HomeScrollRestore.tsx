"use client";

import { useEffect } from "react";

const KEY = "home-scroll";
/** po tym czasie zapamiętana pozycja traci ważność */
const TTL_MS = 30 * 60 * 1000;

type Saved = { path: string; y: number; projectId: string; at: number };

/**
 * Po wejściu w projekt i powrocie (gest „wstecz” albo „Wszystkie projekty”)
 * strona główna wraca w to samo miejsce, zamiast na górę.
 * Jeśli ktoś przeszedł trasą do innego projektu, „Wszystkie projekty” prowadzi do tego projektu.
 */
export default function HomeScrollRestore() {
  useEffect(() => {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return;

    let saved: Saved;
    try {
      saved = JSON.parse(raw) as Saved;
    } catch {
      return;
    }

    let stopped = false;
    const stop = () => (stopped = true);
    const timers: number[] = [];
    const events = ["wheel", "touchstart", "keydown"] as const;

    const restore = () => {
      if (!stopped) window.scrollTo({ top: saved.y, behavior: "instant" });
    };

    // przy nawigacji w aplikacji adres zmienia się dopiero po tym efekcie,
    // więc o tym, czy wracamy w to samo miejsce, decydujemy klatkę później
    const frame = requestAnimationFrame(() => {
      // usuwamy dopiero tutaj: w trybie deweloperskim React uruchamia efekt dwa razy
      sessionStorage.removeItem(KEY);
      const hash = window.location.hash;
      const otherProject =
        hash.startsWith("#project-") && hash !== `#project-${saved.projectId}`;
      const fresh = Date.now() - saved.at < TTL_MS;
      if (saved.path !== window.location.pathname || !fresh || otherProject) return;

      // Next sam przewija do kotwicy (płynnie), więc pozycję ustawiamy kilka razy
      // w pierwszej sekundzie; ruch użytkownika przerywa ponawianie
      restore();
      for (const ms of [120, 350, 700]) timers.push(window.setTimeout(restore, ms));
      events.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
    });

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      events.forEach((ev) => window.removeEventListener(ev, stop));
    };
  }, []);

  useEffect(() => {
    // zapamiętujemy pozycję w chwili kliknięcia linku do projektu
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const match = /\/projects\/([^/?#]+)/.exec(href);
      if (!match) return;
      const saved: Saved = {
        path: window.location.pathname,
        y: window.scrollY,
        projectId: match[1],
        at: Date.now(),
      };
      sessionStorage.setItem(KEY, JSON.stringify(saved));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
