import type { CreativeCategory } from './creative';

/**
 * All services. Keep descriptions to one short line and `deliverables` to ~3 short items.
 * `work` is where the card's "See work" button goes: a project card id (e.g. '#levito-tech-crm'),
 * '#projects', or '#creative' with an optional gallery filter.
 * No prices are shown. To show a fixed price again, set `price` (e.g. '₹4,999') and optionally
 * `included`: that service then appears as a large "Fixed price" card with a WhatsApp button.
 * `group` starts a new labelled row in the services grid.
 */
export interface Service {
  id: string;
  name: string;
  description: string;
  deliverables: string[];
  /** href: section to scroll to; project: opens that project's detail pop-up; filter: gallery filter. */
  work: { href: string; project?: string; filter?: CreativeCategory };
  price: string | null;
  included?: string;
  group?: string;
  /** Used only by a fixed-price card (when `price` is set). */
  whatsappMessage: string;
}

export const SERVICES: Service[] = [
  {
    id: 'business-website',
    group: 'Websites',
    name: 'Business Websites',
    description: 'A professional site for your business.',
    deliverables: ['Responsive', 'SEO setup', 'WhatsApp button'],
    work: { href: '#projects' },
    price: null,
    whatsappMessage: "Hi, I'm interested in website development. Please share the details.",
  },
  {
    id: 'landing-page',
    name: 'Landing Pages',
    description: 'One page built to get enquiries.',
    deliverables: ['Lead pages', 'Offer pages', 'Domain & hosting'],
    work: { href: '#projects' },
    price: null,
    whatsappMessage: "Hi, I'm interested in a landing page. Please share the details.",
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Websites',
    description: 'An online store with cart and payments.',
    deliverables: ['Product pages', 'Checkout', 'Payment gateway'],
    work: { href: '#projects' },
    price: null,
    whatsappMessage: "Hi, I'm interested in an e-commerce website. Please share the details.",
  },
  {
    id: 'desktop-app',
    group: 'Software & growth',
    name: 'Desktop Apps & CRM',
    description: 'Offline software for billing, stock and customers.',
    deliverables: ['Billing', 'Inventory', 'CRM'],
    work: { href: '#projects', project: 'levito-tech-crm' },
    price: null,
    whatsappMessage: 'Hi, I need custom business software.',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    description: 'More visibility and more enquiries.',
    deliverables: ['Social content', 'Lead generation', 'WhatsApp marketing'],
    work: { href: '#projects', project: 'senthil-kumar-realtor' },
    price: null,
    whatsappMessage: "Hi, I'm interested in digital marketing and lead generation.",
  },
  {
    id: 'video-editing',
    group: 'Video & design',
    name: 'Video Editing',
    description: 'Reels, Shorts and ads that hold attention.',
    deliverables: ['Reels & Shorts', 'Captions', 'Motion graphics'],
    work: { href: '#creative', filter: 'video' },
    price: null,
    whatsappMessage: "Hi, I'm interested in video editing services.",
  },
  {
    id: 'ai-video',
    name: 'AI Video',
    description: 'Faster video production with AI tools.',
    deliverables: ['Higgsfield', 'Seedance', 'AE automation'],
    work: { href: '#creative', filter: 'video' },
    price: null,
    whatsappMessage: "Hi, I'm interested in AI video editing services.",
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    description: 'Posts, posters and banners for social media.',
    deliverables: ['Instagram posts', 'Posters', 'Branding'],
    work: { href: '#projects', project: 'senthil-kumar-realtor' },
    price: null,
    whatsappMessage: "Hi, I'm interested in graphic design services.",
  },
  {
    id: 'real-estate-marketing',
    name: 'Real Estate Content',
    description: 'Content that brings property enquiries.',
    deliverables: ['Reel covers', 'Listing posters', 'Tamil scripts'],
    work: { href: '#projects', project: 'senthil-kumar-realtor' },
    price: null,
    whatsappMessage: "Hi, I'm interested in real estate marketing content.",
  },
];
