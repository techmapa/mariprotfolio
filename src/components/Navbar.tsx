import { useCallback, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SECTION_IDS } from '../data/navigation';
import { PROFILE } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { AccentToggle } from './ui/AccentToggle';
import { buttonClass } from './ui/Button';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS as unknown as string[]);
  const close = useCallback(() => setOpen(false), []);
  useEscapeKey(open, close);

  return (
    <header className="nav">
      <div className="wrap">
        <div className="nav-pill">
          <a className="logo" href="#home" aria-label={`${PROFILE.name}, back to top`}>
            <b>{PROFILE.name}</b>
            <span>/ {PROFILE.brand}</span>
          </a>

          <nav aria-label="Main">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                    {'short' in link ? link.short : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <AccentToggle />
            <a className={buttonClass('primary', true, 'btn-hire')} href="#contact">
              Hire Me
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? 'true' : undefined}
                    onClick={close}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
