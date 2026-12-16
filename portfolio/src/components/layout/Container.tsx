import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string };

export default function Container({
  children,
  className = "",
}: Readonly<Props>) {
  return (
    <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}
