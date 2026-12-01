import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  showDivider?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  align = "center",
  showDivider = true,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="font-script text-lg tracking-wide text-[var(--color-brand-green)] sm:text-xl">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-2xl font-bold leading-snug tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {showDivider && (
        <span
          aria-hidden="true"
          className="mt-1 h-1 w-16 rounded-full bg-[var(--color-brand-green)]"
        />
      )}
    </div>
  );
}
