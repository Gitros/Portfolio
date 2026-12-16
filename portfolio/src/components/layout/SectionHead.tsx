export default function SectionHead({
  title,
  subtitle,
}: Readonly<{ title: string; subtitle: string }>) {
  return (
    <div className="max-w-2xl">
      <h2 className="display text-5xl sm:text-6xl lg:text-7xl">{title}</h2>
      <p className="mt-4 text-lg text-soft">{subtitle}</p>
    </div>
  );
}
