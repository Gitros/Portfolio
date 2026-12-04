import Link from "next/link";
import { cn } from "@/lib/cn";

export default function Logo({
  href,
  className,
}: Readonly<{ href: string; className?: string }>) {
  return (
    <Link
      href={href}
      aria-label="Jakub Owczarek"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-600 text-[13px] font-extrabold tracking-tight text-white transition group-hover:bg-accent-700 dark:bg-accent-500 dark:group-hover:bg-accent-400">
        JO
      </span>
      <span className="hidden text-[15px] font-bold tracking-tight text-stone-900 sm:inline dark:text-stone-100">
        Jakub Owczarek
      </span>
    </Link>
  );
}
