import { Process } from './Process';
import { Timeline } from './Timeline';
import { Reveal } from './ui/MotionPrimitives';
import { SectionHeading } from './ui/SectionHeading';

/** Experience & education timeline next to the work process. */
export function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading id="journey-title" eyebrow="Journey" title="Experience & process." />
        </Reveal>
        <Reveal className="bento">
          <Timeline className="s5 t6" />
          <Process className="s7 t6" />
        </Reveal>
      </div>
    </section>
  );
}
