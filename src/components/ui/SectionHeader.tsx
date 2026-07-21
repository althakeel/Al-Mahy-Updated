import type { ReactNode } from "react";

type Align = "start" | "center" | "end";
type Tone = "light" | "dark";

interface SectionHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: Align;
  tone?: Tone;
  className?: string;
}

const alignment: Record<Align, string> = {
  start: "items-start text-start",
  center: "mx-auto items-center text-center",
  end: "ms-auto items-end text-end",
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  tone = "light",
  className = "",
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div className={`flex max-w-2xl flex-col ${alignment[align]} ${className}`}>
      {eyebrow ? (
        <span
          className={`mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${
            isDark ? "text-[#C9A84C]" : "text-brand-accent"
          }`}
        >
          {align !== "center" ? (
            <span
              className={`h-px w-6 ${isDark ? "bg-[#C9A84C]" : "bg-brand-accent"}`}
              aria-hidden="true"
            />
          ) : null}
          {eyebrow}
        </span>
      ) : null}

      <h2
        className={`font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl ${
          isDark ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            isDark ? "text-white/65" : "text-brand-ink-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
