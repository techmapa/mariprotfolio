/**
 * Projects, in display order. Every card has the same layout; "View project" opens a
 * pop-up with the highlights and all images. Images go in public/images/projects/.
 *
 * cover:      image on the card (defaults to the first gallery image).
 * images:     gallery in the pop-up; set `mobile: true` for phone screenshots.
 * summary:    one short sentence for the card.
 * highlights: 3–6 short points shown in the pop-up.
 * results:    real, confirmed figures only.
 * group:      starts a new labelled row, e.g. for older work.
 */
export type ProjectStatus = 'Live' | 'In development' | 'Content' | 'Earlier work';

export interface ProjectImage {
  src: string;
  caption: string;
  mobile?: boolean;
}

export interface Project {
  id: string;
  name: string;
  kind: string;
  status: ProjectStatus;
  group?: string;
  summary: string;
  highlights: string[];
  results?: { value: string; label: string }[];
  tags: string[];
  liveUrl?: string;
  /** Text shown in the browser-style bar above the card image. */
  barLabel: string;
  cover?: string;
  images: ProjectImage[];
}

const IMG = '/images/projects';

export const PROJECTS: Project[] = [
  {
    id: 'grow-capital-mscs',
    name: 'Grow Capital MSCS',
    kind: 'Property platform + CRM',
    status: 'Live',
    summary: 'Property listings, loan tools and a full CRM for a Madurai cooperative society.',
    highlights: [
      'Property listings with search, map view and EMI calculator',
      'CRM for leads, Meta leads, clients and loan applications',
      'Document writing, audit, GST filing and legal workflows',
      'HR & attendance, WhatsApp, forms and blog modules',
      'Custom roles and permissions for each team',
      'Loan reports with Excel export',
    ],
    tags: ['Next.js', 'Supabase', 'CRM'],
    liveUrl: 'https://growcapitalmscs.com/',
    barLabel: 'growcapitalmscs.com',
    images: [
      { src: `${IMG}/grow-capital.webp`, caption: 'Home page with property search' },
      { src: `${IMG}/grow-capital-2.webp`, caption: 'Browse by city and EMI calculator' },
      { src: `${IMG}/grow-capital-mobile.webp`, caption: 'Mobile view', mobile: true },
      { src: `${IMG}/grow-capital-crm-login.webp`, caption: 'CRM sign-in for staff' },
      { src: `${IMG}/grow-capital-crm-dashboard.webp`, caption: 'CRM dashboard (client details blurred)' },
      { src: `${IMG}/grow-capital-crm-reports.webp`, caption: 'Loan reports with Excel export' },
      { src: `${IMG}/grow-capital-crm-roles.webp`, caption: 'Roles and permissions' },
      { src: `${IMG}/grow-capital-crm-products.webp`, caption: 'Loan products catalog' },
    ],
  },
  {
    id: 'mapa-renewx',
    name: 'Mapa RenewX',
    kind: 'Solar company website + CRM',
    status: 'Live',
    summary: 'Solar company website with a savings calculator and CRM.',
    highlights: [
      'On-grid, off-grid and hybrid solar solutions',
      'Solar savings calculator',
      'System-size plans',
      'Free-quote, WhatsApp and partner enquiries',
      'CRM',
    ],
    tags: ['Next.js', 'CRM'],
    liveUrl: 'https://www.maparenewx.com/',
    barLabel: 'maparenewx.com',
    images: [
      { src: `${IMG}/mapa-renewx.webp`, caption: 'Home page' },
      { src: `${IMG}/mapa-renewx-2.webp`, caption: 'Solar solutions' },
      { src: `${IMG}/mapa-renewx-3.webp`, caption: 'Savings calculator and system plans' },
      { src: `${IMG}/mapa-renewx-mobile.webp`, caption: 'Mobile view', mobile: true },
    ],
  },
  {
    id: 'lawmapa',
    name: 'Law Mapa',
    kind: 'Legal services website',
    status: 'Live',
    summary: 'Website for a legal services firm in Madurai.',
    highlights: [
      'Practice areas: advisory, property, contracts, compliance',
      'Find-a-lawyer and legal documents sections',
      'Team page and contact form',
      'Bar Council disclaimer on entry',
    ],
    tags: ['Contact form', 'Responsive'],
    liveUrl: 'https://lawmapa.com/',
    barLabel: 'lawmapa.com',
    images: [
      { src: `${IMG}/lawmapa.webp`, caption: 'Home page' },
      { src: `${IMG}/lawmapa-2.webp`, caption: 'Practice areas' },
      { src: `${IMG}/lawmapa-3.webp`, caption: 'Contact form' },
      { src: `${IMG}/lawmapa-mobile.webp`, caption: 'Mobile view', mobile: true },
    ],
  },
  {
    id: 'mapa-holidays',
    name: 'Mapa Holidays',
    kind: 'Travel agency website',
    status: 'Live',
    summary: 'Travel agency website with tour packages and a trip enquiry form.',
    highlights: [
      'Tour packages and international trips',
      'Hotels and travel services',
      'Trip enquiry form',
      'WhatsApp chat button',
    ],
    tags: ['Enquiry form', 'WhatsApp chat'],
    liveUrl: 'https://mapaholidays.in/',
    barLabel: 'mapaholidays.in',
    images: [
      { src: `${IMG}/mapa-holidays.webp`, caption: 'Home page with trip enquiry' },
      { src: `${IMG}/mapa-holidays-2.webp`, caption: 'Tour packages' },
      { src: `${IMG}/mapa-holidays-3.webp`, caption: 'Travel services' },
      { src: `${IMG}/mapa-holidays-mobile.webp`, caption: 'Mobile view', mobile: true },
    ],
  },
  {
    id: 'levito-tech-crm',
    name: 'Levito Tech CRM',
    kind: 'Desktop billing app',
    status: 'In development',
    summary: 'Offline billing and business app for Windows.',
    highlights: [
      'Bill generator and invoices',
      'Stock and category management',
      'Server and table management',
      'Sales, profit and non-inventory reports',
      'Revenue dashboard and low-stock alerts',
      'Import / export, works offline',
    ],
    tags: ['Electron', 'React', 'SQLite'],
    barLabel: 'Levito Tech CRM · Windows',
    images: [
      { src: `${IMG}/levito-crm.webp`, caption: 'Dashboard' },
      { src: `${IMG}/crm-bill.webp`, caption: 'Bill generator' },
      { src: `${IMG}/crm-stock.webp`, caption: 'Stock management' },
      { src: `${IMG}/crm-reports.webp`, caption: 'Reports and analytics' },
    ],
  },
  {
    id: 'senthil-kumar-realtor',
    name: 'Senthil Kumar Realtor',
    kind: 'Real estate Instagram growth',
    status: 'Content',
    summary: "Grew a Chennai real estate agent's Instagram from 0 to 3,003 followers.",
    highlights: [
      'Property reel covers and listing posters',
      'Reel content and Tamil / Tanglish voiceover scripts',
      'Property descriptions and calls to action',
    ],
    results: [
      { value: '0 → 3,003', label: 'Instagram followers' },
      { value: '239.4K', label: 'views in 30 days' },
      { value: '45', label: 'posts' },
    ],
    tags: ['Reel covers', 'Posters', 'Voiceover scripts'],
    barLabel: 'Instagram · senthil_kumar_realtor',
    cover: `${IMG}/realtor-cover.webp`,
    images: [
      { src: `${IMG}/realtor-2.webp`, caption: 'After: 45 posts, 3,003 followers', mobile: true },
      { src: `${IMG}/realtor-before.webp`, caption: 'Before: new account', mobile: true },
      { src: `${IMG}/realtor-1.webp`, caption: '2 BHK Selaiyur reel cover', mobile: true },
      { src: `${IMG}/realtor-3.webp`, caption: '3 BHK Porur DLF reel cover', mobile: true },
    ],
  },
  {
    id: 'kanthan-travels',
    group: 'Earlier work · no longer online',
    name: 'Kanthan Travels',
    kind: 'Travel & rental website',
    status: 'Earlier work',
    summary: 'Vehicle rental and travel website for a Chennai business.',
    highlights: [
      'Car, tempo traveller, mini coach and bus rentals',
      'Popular destinations and packages',
      'Gallery and contact page',
      'WhatsApp button',
    ],
    tags: ['Rental listings', 'Gallery'],
    barLabel: 'Kanthan Travels',
    images: [
      { src: `${IMG}/kanthan-travels.webp`, caption: 'Home page' },
      { src: `${IMG}/kanthan-travels-2.webp`, caption: 'Rental fleet' },
      { src: `${IMG}/kanthan-travels-3.webp`, caption: 'About and packages' },
    ],
  },
  {
    id: 'marri-edits',
    name: 'Marri Edits',
    kind: 'My earlier brand site',
    status: 'Earlier work',
    summary: 'Website for my earlier video and design brand.',
    highlights: [
      'Web design, video editing and poster design services',
      'Portfolio, Meta ads and contact pages',
      'Testimonial slider and newsletter sign-up',
      'Built with WordPress and Elementor',
    ],
    tags: ['WordPress', 'Elementor'],
    barLabel: 'Marri Edits',
    images: [
      { src: `${IMG}/marri-edits.webp`, caption: 'Home page' },
      { src: `${IMG}/marri-edits-2.webp`, caption: 'Services and about' },
      { src: `${IMG}/marri-edits-4.webp`, caption: 'Testimonial slider' },
      { src: `${IMG}/marri-edits-3.webp`, caption: 'Footer with contact and newsletter' },
    ],
  },
];
