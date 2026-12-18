import { cn } from "@/lib/cn";

/** Wagonik kolejki linowej: znacznik bieżącej stacji. */
export default function Gondola({
  className,
  hanger = "#fff",
}: Readonly<{ className?: string; hanger?: string }>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 24" className={cn("gondola", className)}>
      <path d="M11 0v7" stroke={hanger} strokeWidth="2" />
      <rect x="1" y="6" width="20" height="17" rx="5" fill="#ff9233" />
      <path
        d="M4 11.5a2.5 2.5 0 0 1 2.5-2.5H10v7H4zM12 9h3.500a2.500 2.500 0 0 1 2.500 2.500V16h-6z"
        fill="#1c1030"
      />
    </svg>
  );
}
