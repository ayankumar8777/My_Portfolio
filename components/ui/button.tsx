import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-black font-semibold shadow-[0_4px_16px_rgba(168,255,0,0.2)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(168,255,0,0.35)] hover:bg-highlight focus-visible:outline-accent",
  secondary:
    "border border-white/[0.08] bg-surface text-text hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_0_16px_rgba(168,255,0,0.15)] focus-visible:outline-accent",
  ghost:
    "text-muted hover:bg-white/[0.03] hover:text-accent focus-visible:outline-accent"
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  const sharedClassName = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-700 ease-in-out",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variants[variant],
    className
  );

  if (isExternal) {
    return (
      <a href={href} className={sharedClassName} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={sharedClassName} {...props}>
      {children}
    </Link>
  );
}
