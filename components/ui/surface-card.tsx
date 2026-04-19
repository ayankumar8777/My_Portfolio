import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

export function SurfaceCard({ children, className, ...props }: SurfaceCardProps) {
  return (
    <div className={cn("surface-panel", className)} {...props}>
      {children}
    </div>
  );
}
