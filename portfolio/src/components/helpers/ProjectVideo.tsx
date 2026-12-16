export default function ProjectVideo({
  youtubeId,
  title,
}: Readonly<{ youtubeId: string; title: string }>) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[1.75rem] bg-panel">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
