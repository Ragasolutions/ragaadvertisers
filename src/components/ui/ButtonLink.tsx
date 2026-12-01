import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "dark";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  isExternal?: boolean;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand-green)] text-white border border-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-hover)] hover:border-[var(--color-brand-green-hover)] shadow-sm",
  secondary:
    "bg-white text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]",
  outline:
    "bg-transparent text-[var(--color-brand-green)] border border-[var(--color-brand-green)] hover:bg-[var(--color-brand-green)] hover:text-white",
  dark:
    "bg-[var(--color-text-primary)] text-white border border-[var(--color-text-primary)] hover:bg-[var(--color-brand-green)] hover:border-[var(--color-brand-green)] shadow-sm",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  isExternal = false,
  className,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
    variantClasses[variant],
    className
  );

  if (isExternal || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
