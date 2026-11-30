import { useEffect, useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { CREATIVE_CATEGORIES, CREATIVE_ITEMS, type CreativeCategory } from '../data/creative';
import { Lightbox } from './Lightbox';
import { Reveal } from './ui/MotionPrimitives';
import { Media } from './ui/Media';
import { SectionHeading } from './ui/SectionHeading';

type Filter = 'all' | CreativeCategory;

const SHAPE_CLASS = { tall: 'tall', wide: 'wide', square: '' } as const;

export function CreativeGallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === 'all' ? CREATIVE_ITEMS : CREATIVE_ITEMS.filter((item) => item.category === filter)),
    [filter],
  );

  // Other sections (e.g. the realtor project card) can jump to a category.
  useEffect(() => {
    const onFilter = (event: Event) => setFilter((event as CustomEvent<Filter>).detail);
    window.addEventListener('creative-filter', onFilter);
    return () => window.removeEventListener('creative-filter', onFilter);
  }, []);

  // Only show tabs for categories that have work in them.
  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    ...CREATIVE_CATEGORIES.filter((c) => CREATIVE_ITEMS.some((item) => item.category === c.id)),
  ];

  return (
    <section id="creative" className="section" aria-labelledby="creative-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading id="creative-title" eyebrow="Creative portfolio" title="Reels, thumbnails and designs." />
        </Reveal>

        <div className="tabs" role="group" aria-label="Filter creative work">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="tab"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <p className="text-muted">No work in this category yet.</p>
        ) : (
          <div className="gallery">
            {items.map((item, i) => {
              const category = CREATIVE_CATEGORIES.find((c) => c.id === item.category)?.label;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`g-item ${SHAPE_CLASS[item.shape]}`}
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open ${item.title}${item.video || item.instagram ? ' video' : ''}`}
                >
                  <Media src={item.image} alt={item.title} />
                  {(item.video || item.instagram) && (
                    <span className="play" aria-hidden="true">
                      <Play fill="currentColor" />
                    </span>
                  )}
                  <span className="cap">
                    <b>{item.title}</b>
                    <span>{category}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Lightbox items={items} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </section>
  );
}
