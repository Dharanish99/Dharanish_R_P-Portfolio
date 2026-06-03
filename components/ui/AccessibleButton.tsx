import { cn } from "@/lib/utils/cn";

interface AccessibleButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}

export default function AccessibleButton({
  children,
  onClick,
  href,
  variant = "primary",
  disabled = false,
  className,
  ariaLabel,
  type = "button",
}: AccessibleButtonProps) {
  const baseStyles = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm",
    "font-medium text-sm tracking-wide transition-all duration-300",
    "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    {
      "bg-accent text-background hover:bg-accent/90 active:scale-[0.98]":
        variant === "primary",
      "border border-border text-foreground hover:border-accent hover:text-accent active:scale-[0.98]":
        variant === "secondary",
      "text-muted hover:text-foreground active:scale-[0.98]":
        variant === "ghost",
    },
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={baseStyles}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseStyles}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
