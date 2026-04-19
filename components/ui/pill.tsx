import { cn } from "@/lib/utils";

type PillProps = {
  children: React.ReactNode;
  className?: string;
};

export function Pill({ children, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent/20 bg-accent/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-accent",
        className
      )}
    >
      {children}
    </span>
  );
}
