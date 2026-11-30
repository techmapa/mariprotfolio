import { Fragment } from 'react';
import { PROFILE } from '../data/profile';
import { Reveal } from './ui/MotionPrimitives';
import { Media } from './ui/Media';
import { SectionHeading } from './ui/SectionHeading';
import { Value } from './ui/Value';

/** Renders **bold** segments from the data file. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export function About() {
  const { education } = PROFILE;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading id="about-title" eyebrow="About" title="Developer & creator." />
        </Reveal>

        <Reveal className="bento">
          <figure className="card portrait s4 t6 row-span-2">
            <Media src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} />
            <span className="corner c-l">1080 × 1920</span>
            <span className="corner c-r">
              <i aria-hidden="true" />
              REC
            </span>
            <figcaption className="lower-third">
              <b>{PROFILE.name}</b>
              <span>{PROFILE.role}</span>
            </figcaption>
          </figure>

          <div className="card about-text s8 t6">
            <span className="label">Who I am</span>
            {PROFILE.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[clamp(18px,2vw,22px)]! leading-snug">
                <Rich text={paragraph} />
              </p>
            ))}
          </div>

          <div className="card s4 t3">
            <span className="label">Education</span>
            <div className="big-word">
              {education.degree}
              <small>
                {education.institution} · <Value value={education.year} />
              </small>
            </div>
          </div>

          <div className="card s4 t3">
            <span className="label">Based in</span>
            <div className="big-word">
              <Value value={PROFILE.city} />, {PROFILE.state}
              <small>Freelancing as {PROFILE.brand}</small>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
