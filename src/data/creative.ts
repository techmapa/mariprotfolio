/**
 * Creative portfolio items. Only real work goes here; filter tabs with no items are hidden.
 *
 * shape:     'tall' (9:16 reels/covers), 'wide' (16:9 videos/banners) or 'square' (posts/posters).
 * image:     cover image in public/images/creative/ (or another public path).
 * instagram: an Instagram reel/post link. The reel plays inside the site through
 *            Instagram's embed, with a "Watch on Instagram" link.
 * video:     a self-hosted MP4 in public/videos/ (plays in the site's own player).
 *
 * To add work, copy an item, change the id, title, category and files.
 */
export const CREATIVE_CATEGORIES = [
  { id: 'video', label: 'Video Editing' },
  { id: 'thumbnails', label: 'Instagram Thumbnails' },
  { id: 'design', label: 'Graphic Design' },
  { id: 'posters', label: 'Promotional Posters' },
  { id: 'real-estate', label: 'Real Estate Creatives' },
] as const;

export type CreativeCategory = (typeof CREATIVE_CATEGORIES)[number]['id'];

export interface CreativeItem {
  id: string;
  title: string;
  category: CreativeCategory;
  shape: 'tall' | 'wide' | 'square';
  image: string;
  instagram?: string;
  video?: string;
  size: string;
}

export const CREATIVE_ITEMS: CreativeItem[] = [
  {
    id: 'reel-client-website',
    title: 'Client website launch',
    category: 'video',
    shape: 'tall',
    image: '/images/creative/ig-DMP8JxtSZ5B.webp',
    instagram: 'https://www.instagram.com/reel/DMP8JxtSZ5B/',
    size: 'Instagram Reel · @levito.tech',
  },
  {
    id: 'reel-website-platforms',
    title: 'Website platforms explained',
    category: 'video',
    shape: 'tall',
    image: '/images/creative/ig-DNBBnkPSucs.webp',
    instagram: 'https://www.instagram.com/reel/DNBBnkPSucs/',
    size: 'Instagram Reel · Tanglish',
  },
  {
    id: 'reel-domain-hosting',
    title: 'Domain & hosting explained',
    category: 'video',
    shape: 'tall',
    image: '/images/creative/ig-DNTBivdSjJb.webp',
    instagram: 'https://www.instagram.com/reel/DNTBivdSjJb/',
    size: 'Instagram Reel · Tanglish',
  },
  {
    id: 'property-cover-selaiyur',
    title: '2 BHK Selaiyur reel cover',
    category: 'real-estate',
    shape: 'tall',
    image: '/images/projects/realtor-1.webp',
    size: 'Reel cover · Senthil Kumar Realtor',
  },
  {
    id: 'property-cover-porur',
    title: '3 BHK Porur DLF reel cover',
    category: 'real-estate',
    shape: 'tall',
    image: '/images/projects/realtor-3.webp',
    size: 'Reel cover · Senthil Kumar Realtor',
  },
];
