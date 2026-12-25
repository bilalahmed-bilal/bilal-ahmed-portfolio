import Link from "next/link";
import { cn } from "@/lib/utils";

export function Button({
  children,
  className,
  variant = "solid",
  href,
  onClick,
  size = "md",
  external = false,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  external?: boolean;
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
    size === "sm" && "min-h-10 px-4 text-sm",
    size === "md" && "min-h-11 px-5 text-sm",
    size === "lg" && "min-h-12 px-5 text-sm sm:text-base",
    variant === "solid" &&
      "border-transparent bg-primary text-primary-foreground hover:bg-[var(--primary-hover)]",
    variant === "outline" &&
      "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--surface-subtle)]",
    variant === "ghost" &&
      "border-transparent bg-transparent text-[var(--muted-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]",
    className,
  );
  if (href && external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  if (href)
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
