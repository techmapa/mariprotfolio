import { Fragment, useEffect, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './ui/MotionPrimitives';
import { SectionHeading } from './ui/SectionHeading';

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((project) => project.id === openId) ?? null;

  // Service cards can open a project directly ("See work").
  useEffect(() => {
    const onOpen = (event: Event) => setOpenId((event as CustomEvent<string>).detail);
    window.addEventListener('open-project', onOpen);
    return () => window.removeEventListener('open-project', onOpen);
  }, []);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading id="projects-title" eyebrow="Projects" title="Selected work." />
        </Reveal>
        <Reveal className="proj-grid">
          {PROJECTS.map((project) => (
            <Fragment key={project.id}>
              {project.group && <div className="svc-group">{project.group}</div>}
              <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
            </Fragment>
          ))}
        </Reveal>
      </div>
      <ProjectModal project={open} onClose={() => setOpenId(null)} />
    </section>
  );
}
