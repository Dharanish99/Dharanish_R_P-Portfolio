import { cn } from "@/lib/utils/cn";

interface SectionLabelProps {
  number: string;
  title: string;
  className?: string;
}

export default function SectionLabel({ number, title, className }: SectionLabelProps) {
  return (
    <div className={cn("section-label flex items-center gap-3 mb-8", className)}>
      <span className="text-accent font-mono">{number}</span>
      <span className="w-8 h-px bg-border" aria-hidden="true" />
      <span>{title}</span>
    </div>
  );
}
