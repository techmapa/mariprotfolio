import { ACCENTS, useAccent, type Accent } from '../../lib/accent';

const OPTIONS = Object.keys(ACCENTS) as Accent[];

export function AccentToggle() {
  const { accent, setAccent } = useAccent();

  return (
    <div className="accent-toggle" role="group" aria-label="Accent colour">
      {OPTIONS.map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={accent === key}
          onClick={(event) => {
            // The new colour spreads out from this button.
            const rect = event.currentTarget.getBoundingClientRect();
            setAccent(key, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
          }}
          title={`${ACCENTS[key].label} accent`}
        >
          <i style={{ background: ACCENTS[key].swatch }} aria-hidden="true" />
          <span className="lbl">{ACCENTS[key].label}</span>
        </button>
      ))}
    </div>
  );
}
