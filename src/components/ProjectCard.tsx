import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { Media } from './ui/Media';

export const BADGE_CLASS: Record<Project['status'], string> = {
  Live: 'live',
  'In development': 'dev',
  Content: '',
  'Earlier work': '',
};

export function StatusBadge({ status }: { status: Project['status'] }) {
  return (
    <span className={`badge ${BADGE_CLASS[status]}`}>
      {BADGE_CLASS[status] && <i aria-hidden="true" />}
      {status}
    </span>
  );
}

/** One project card. Every card has the same structure so the grid lines up. */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cover = project.cover ?? project.images[0]?.src ?? '';

  return (
    <article id={project.id} className="card proj-card">
      <button type="button" className="shot shot-btn" onClick={onOpen} aria-label={`View ${project.name} project`}>
        <span className="bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{project.barLabel}</span>
        </span>
        <span className="body">
          <Media src={cover} alt={`${project.name} screenshot`} className="object-top" />
        </span>
      </button>

      <div className="p-head">
        <span className="kind">{project.kind}</span>
        <StatusBadge status={project.status} />
      </div>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ul className="chips mono" aria-label="Tech and features">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="proj-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={onOpen}>
          View project <ArrowRight aria-hidden="true" />
        </button>
        {project.liveUrl && (
          <a className="p-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live site <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
