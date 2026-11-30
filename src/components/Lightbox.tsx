import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CREATIVE_CATEGORIES, type CreativeItem } from '../data/creative';
import { withBase } from '../lib/asset';
import { Media } from './ui/Media';

interface LightboxProps {
  items: CreativeItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

function categoryLabel(item: CreativeItem) {
  return CREATIVE_CATEGORIES.find((c) => c.id === item.category)?.label ?? '';
}

function Video({ item }: { item: CreativeItem }) {
  const [failed, setFailed] = useState(false);
  if (failed || !item.video) {
    return (
      <div className="media-ph" role="img" aria-label={`${item.title} (video coming soon)`}>
        <span>
          Add video
          <br />
          public{item.video}
        </span>
      </div>
    );
  }
  return (
    <video
      src={withBase(item.video)}
      poster={withBase(item.image)}
      controls
      autoPlay
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
    />
  );
}

/** Instagram's official embed: the reel plays inside the site. */
function InstagramEmbed({ item }: { item: CreativeItem }) {
  const match = item.instagram?.match(/instagram\.com\/(reel|p)\/([^/?#]+)/);
  if (!match) return null;
  return (
    <iframe
      className="ig-embed"
      src={`https://www.instagram.com/${match[1]}/${match[2]}/embed/`}
      title={`${item.title} on Instagram`}
      allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
      allowFullScreen
    />
  );
}

/** Pop-up viewer for images, videos and Instagram reels. Esc closes, arrow keys move between items. */
export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = index !== null ? items[index] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  const step = useCallback(
    (delta: number) => {
      if (index === null || items.length < 2) return;
      onNavigate((index + delta + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, step]);

  return (
    <dialog
      ref={dialogRef}
      className={`lightbox${item?.instagram ? ' is-reel' : ''}`}
      aria-labelledby="lightbox-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {item && (
        <>
          <div className="lb-media">
            {item.instagram ? (
              <InstagramEmbed key={item.id} item={item} />
            ) : item.video ? (
              <Video key={item.id} item={item} />
            ) : (
              <Media key={item.id} src={item.image} alt={item.title} fit="contain" loading="eager" />
            )}
          </div>
          <div className="lb-foot">
            <div className="min-w-0">
              <b id="lightbox-title">{item.title}</b>
              <span>
                {categoryLabel(item)} · {item.size}
              </span>
              {item.instagram && (
                <a className="lb-ig" href={item.instagram} target="_blank" rel="noopener noreferrer">
                  Watch on Instagram <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="flex gap-2">
              {items.length > 1 && (
                <>
                  <button type="button" className="icon-btn" aria-label="Previous" onClick={() => step(-1)}>
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button type="button" className="icon-btn" aria-label="Next" onClick={() => step(1)}>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              )}
              <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
                <X aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
