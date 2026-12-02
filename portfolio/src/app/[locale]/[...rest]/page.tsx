import { notFound } from "next/navigation";

// Nieznane adresy (np. /pl/cos) trafiają tutaj, żeby 404 renderowało się
// w layoucie języka (z navbarem, stopką i poprawnym lang).
export default function CatchAll() {
  notFound();
}
