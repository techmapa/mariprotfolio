export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'creative', label: 'Creative Portfolio', short: 'Creative' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SECTION_IDS = NAV_LINKS.map((link) => link.id);
