interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
}

export function SectionHeading({ id, eyebrow, title, lede }: SectionHeadingProps) {
  return (
    <div className="sec-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="h2">
          {title}
        </h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
