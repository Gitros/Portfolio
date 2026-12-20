export default function SectionHead({
  title,
  subtitle,
}: Readonly<{ title: string; subtitle: string }>) {
  return (
    <div>
      {/* odcinek liny ze stacją: wyraźny początek nowej sekcji przy przewijaniu */}
      <div aria-hidden="true" className="relative mb-8 h-5 lg:mb-10">
        <svg
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-5 w-full overflow-visible text-line"
        >
          <path
            d="M0 4 Q50 18 100 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="absolute left-0 top-0 h-4 w-4 -translate-y-[0.125rem] rounded-full border-[3px] border-coal bg-orange ring-4 ring-paper" />
      </div>
      <div className="max-w-2xl">
        <h2 className="display text-[3.25rem] sm:text-6xl lg:text-7xl">{title}</h2>
        {/* podtytuł jako podpis narratora */}
        <p className="caption mt-5 text-pretty">{subtitle}</p>
      </div>
    </div>
  );
}
