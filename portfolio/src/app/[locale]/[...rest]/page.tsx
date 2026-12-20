import type { Metadata } from "next";
import { notFound } from "next/navigation";

// tytuł z not-found.tsx po hydracji zastępuje tytuł tej strony, więc ustawiamy go też tutaj
export const metadata: Metadata = { title: "404" };

// Nieznane adresy (np. /pl/cos) trafiają tutaj, żeby 404 renderowało się
// w layoucie języka (z navbarem, stopką i poprawnym lang).
export default function CatchAll() {
  notFound();
}
