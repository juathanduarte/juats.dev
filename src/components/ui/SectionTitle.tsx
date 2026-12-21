interface SectionTitleProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "split";
  children?: React.ReactNode;
}

const SectionTitle = ({
  index,
  label,
  title,
  subtitle,
  align = "left",
  children,
}: SectionTitleProps) => {
  return (
    <header
      className={`flex flex-col gap-6 ${
        align === "split" ? "md:flex-row md:items-end md:justify-between" : ""
      }`}
    >
      <div className="flex flex-col gap-4 max-w-3xl">
        <p className="flex items-center gap-3 text-[0.8125rem] font-mono font-medium uppercase tracking-[0.05em] text-ink-muted">
          <span className="text-crimson">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line" />
          <span>{label}</span>
        </p>
        <h2 className="section-title">{title}</h2>
        {subtitle && (
          <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </header>
  );
};

export default SectionTitle;
