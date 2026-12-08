export default function SectionHeader({ label }) {
  return (
    <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
        />
        <span>{label}</span>
      </span>
      <span className="h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}
