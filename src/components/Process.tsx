import { PROCESS } from '../data/journey';

export function Process({ className = '' }: { className?: string }) {
  return (
    <div className={`card ${className}`}>
      <span className="label">How I work</span>
      <ol className="steps">
        {PROCESS.map((step) => (
          <li key={step}>
            <b>{step}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}
