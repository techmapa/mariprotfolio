import { Suspense, lazy, useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { buttonClass } from './ui/Button';

const Centerpiece = lazy(() => import('./Centerpiece'));

export function Hero() {
  const [shapeReady, setShapeReady] = useState(false);
  const onReady = useCallback(() => setShapeReady(true), []);

  return (
    <section id="home" className="s-hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <span className="pill rise">
          <span className="dot" aria-hidden="true" />
          {PROFILE.availability}
        </span>

        <h1 id="hero-title" className="hero-title rise d1">
          {PROFILE.headlineLead} <em>{PROFILE.headlineEmphasis}</em>
        </h1>

        <ul className="subline rise d2" aria-label="What I do">
          {PROFILE.subHeadline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="hero-intro rise d2">
          I'm <strong>{PROFILE.name}</strong>. {PROFILE.intro}
        </p>

        <div className="ctas hero-ctas rise d3">
          <a className={buttonClass('primary')} href="#projects">
            View Projects <ArrowRight aria-hidden="true" />
          </a>
          <a className={buttonClass('ghost')} href="#contact">
            Hire Me
          </a>
        </div>

        <div className="stage" aria-hidden="true">
          {!shapeReady && (
            <div className="stage-fallback">
              <i />
            </div>
          )}
          <Suspense fallback={null}>
            <Centerpiece onReady={onReady} />
          </Suspense>
          <span className="tag t1">&lt;/&gt; Websites &amp; apps</span>
          <span className="tag t2">▶ Reels &amp; video</span>
          <span className="tag t3">◆ Design</span>
        </div>
      </div>
    </section>
  );
}
