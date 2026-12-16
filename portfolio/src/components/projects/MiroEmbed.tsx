/** Osadzona tablica Miro; przyjmujemy tylko adresy z miro.com. */
function isMiroUrl(url: string) {
  try {
    return new URL(url).hostname === "miro.com";
  } catch {
    return false;
  }
}

export default function MiroEmbed({
  embedUrl,
  title,
}: Readonly<{ embedUrl: string; title: string }>) {
  if (!isMiroUrl(embedUrl)) return null;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-[1.75rem] border-2 border-line">
      <iframe
        className="h-full w-full"
        src={embedUrl}
        title={title}
        loading="lazy"
        allow="fullscreen; clipboard-read; clipboard-write"
        allowFullScreen
      />
    </div>
  );
}
