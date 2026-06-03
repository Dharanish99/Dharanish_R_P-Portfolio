import { cn } from "@/lib/utils/cn";

interface PillProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "gold";
  className?: string;
}

export default function Pill({ children, variant = "default", className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide",
        {
          "bg-surface text-muted border border-border": variant === "default",
          "bg-accent/10 text-accent border border-accent/20": variant === "accent",
          "bg-gold/10 text-gold border border-gold/20": variant === "gold",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
