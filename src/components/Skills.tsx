import { SKILL_GROUPS } from '../data/skills';
import { Reveal } from './ui/MotionPrimitives';
import { SectionHeading } from './ui/SectionHeading';

/** Column spans that fill two full rows of 12 for six groups. */
const SPANS = ['s5', 's4', 's3', 's4', 's4', 's4'];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading id="skills-title" eyebrow="Skills" title="Skills & tools." />
        </Reveal>
        <Reveal className="bento">
          {SKILL_GROUPS.map((group, i) => (
            <div key={group.name} className={`card ${SPANS[i] ?? 's4'} t3`}>
              <h3 className="text-[17px]">{group.name}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
