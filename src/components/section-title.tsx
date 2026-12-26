type SectionTitleProps = {
  id: string;
  children: string;
};

export function SectionTitle({ id, children }: SectionTitleProps) {
  return (
    <div
      data-reveal="rise lines"
      className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[clamp(1.25rem,4vw,4rem)] before:h-px before:-translate-y-5.5 before:bg-clay/35 after:h-px after:translate-y-5.5 after:bg-clay/35"
    >
      <h2 id={id} className="title text-section">
        {children}
      </h2>
    </div>
  );
}
