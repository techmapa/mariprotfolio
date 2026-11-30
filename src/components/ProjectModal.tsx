import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { StatusBadge } from './ProjectCard';
import { Media } from './ui/Media';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/** Project detail pop-up: image gallery plus highlights. Esc closes, arrow keys change image. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const count = project?.images.length ?? 0;
  const step = useCallback(
    (delta: number) => {
      if (count < 2) return;
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, step]);

  const image = project?.images[index];

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <button type="button" className="icon-btn pm-close" aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      )}
      {project && image && (
        <div className="pm-grid">
          <div className="pm-media">
            <div className={`pm-stage ${image.mobile ? 'is-mobile' : ''}`}>
              <Media key={image.src} src={image.src} alt={`${project.name}: ${image.caption}`} fit="contain" loading="eager" />
              {count > 1 && (
                <>
                  <button type="button" className="icon-btn pm-prev" aria-label="Previous image" onClick={() => step(-1)}>
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button type="button" className="icon-btn pm-next" aria-label="Next image" onClick={() => step(1)}>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <p className="pm-caption">
              {image.caption}
              <span>
                {index + 1} / {count}
              </span>
            </p>
            {count > 1 && (
              <div className="pm-thumbs" role="group" aria-label="Images">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className="pm-thumb"
                    aria-label={`Show image ${i + 1}: ${img.caption}`}
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                  >
                    <Media src={img.src} alt="" className="object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pm-info">
            <div className="p-head">
              <span className="kind">{project.kind}</span>
              <StatusBadge status={project.status} />
            </div>
            <h3 id="project-modal-title" className="pm-title">
              {project.name}
            </h3>
            <p>{project.summary}</p>

            {project.results && (
              <dl className="results">
                {project.results.map((result) => (
                  <div key={result.label}>
                    <dt>{result.label}</dt>
                    <dd>{result.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="planned">
              <b>{project.status === 'Content' ? 'What I did' : 'What I built'}</b>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <ul className="chips mono" aria-label="Tech and features">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            {project.liveUrl && (
              <a
                className="btn btn-primary btn-sm pm-live"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live site <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
