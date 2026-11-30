import { NAV_LINKS } from '../data/navigation';
import { CONTACT, PROFILE } from '../data/profile';
import { isPlaceholder } from '../lib/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-10">
      <div className="wrap">
        <div className="foot">
          <div>
            <b>{PROFILE.name}</b>
            <p>
              {PROFILE.role} · Powered by {PROFILE.brand}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul>
              {NAV_LINKS.filter((link) => link.id !== 'home').map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{'short' in link ? link.short : link.label}</a>
                </li>
              ))}
              <li>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              {!isPlaceholder(CONTACT.linkedinUrl) && (
                <li>
                  <a href={CONTACT.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <div className="copy">
          <span>
            © {year} {PROFILE.name} · {PROFILE.brand}
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
