import { TIMELINE } from '../data/journey';
import { Value } from './ui/Value';

export function Timeline({ className = '' }: { className?: string }) {
  return (
    <div className={`card ${className}`}>
      <span className="label">Experience &amp; education</span>
      <ol className="tl">
        {TIMELINE.map((entry) => (
          <li key={entry.title}>
            <div>
              <span className="when">
                <Value value={entry.when} />
              </span>
              <b>{entry.title}</b>
              <span className="org">{entry.org}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
