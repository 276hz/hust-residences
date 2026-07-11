import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  variant?: "light" | "dark";
}

/**
 * Stand-in for real photography. Replace with <Image src="..." fill /> from next/image
 * once final assets are available — this component keeps the same aspect-ratio wrapper
 * so no layout changes are needed at swap time.
 */
export function ImagePlaceholder({ label, className, variant = "light" }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? "Hình ảnh dự án"}
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        variant === "light"
          ? "bg-gradient-to-br from-ivory-deep via-gold-light/30 to-bronze/20"
          : "bg-gradient-to-br from-charcoal via-bronze/40 to-charcoal",
        className,
      )}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {label && (
        <span
          className={cn(
            "relative z-10 px-6 text-center text-xs font-medium uppercase tracking-eyebrow",
            variant === "light" ? "text-bronze/70" : "text-gold-light/70",
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
