import Link from "next/link";
import { cn } from "@/lib/cn";

export default function Logo({
  href,
  className,
  hideNameOnTablet = false,
}: Readonly<{
  href: string;
  className?: string;
  /** w navbarze na tablecie (md) nie ma miejsca na imię obok pełnego menu */
  hideNameOnTablet?: boolean;
}>) {
  return (
    <Link
      href={href}
      aria-label="Jakub Owczarek"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-600 text-[13px] font-extrabold tracking-tight text-white transition group-hover:bg-accent-700 dark:bg-accent-500 dark:group-hover:bg-accent-400">
        JO
      </span>
      <span
        className={cn(
          "hidden whitespace-nowrap text-[15px] font-bold tracking-tight text-zinc-900 sm:inline dark:text-zinc-100",
          hideNameOnTablet && "md:hidden lg:inline",
        )}
      >
        Jakub Owczarek
      </span>
    </Link>
  );
}
