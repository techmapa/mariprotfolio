import { CONTACT } from '../data/profile';
import { buildWhatsAppLink, isPlaceholder } from '../lib/whatsapp';
import { ContactForm } from './ContactForm';
import { WhatsAppButton } from './ui/Button';
import { Reveal } from './ui/MotionPrimitives';
import { Value } from './ui/Value';

function Channel({ label, value, href }: { label: string; value: string; href?: string }) {
  const ready = !isPlaceholder(value);
  return (
    <div className="mini">
      <small>{label}</small>
      {ready && href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
          {value}
        </a>
      ) : (
        <Value value={value} />
      )}
    </div>
  );
}

export function Contact() {
  const linkedinLabel = isPlaceholder(CONTACT.linkedinUrl)
    ? CONTACT.linkedinUrl
    : CONTACT.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <Reveal className="wrap bento">
        <div className="card s5 t6 justify-between gap-6">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="h2">
              Have a project or role in mind?
            </h2>
            <p className="mt-3.5">WhatsApp is the fastest way to reach me.</p>
          </div>
          <WhatsAppButton message={CONTACT.defaultWhatsAppMessage} className="self-start">
            Chat on WhatsApp
          </WhatsAppButton>
        </div>

        <div className="card s7 t6 row-span-2">
          <span className="label">Send an enquiry</span>
          <ContactForm />
        </div>

        <div className="c-mini s5 t6">
          <Channel
            label="WhatsApp"
            value={CONTACT.whatsappDisplay}
            href={buildWhatsAppLink(CONTACT.defaultWhatsAppMessage)}
          />
          <Channel label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
          <Channel label="Instagram" value={CONTACT.instagramHandle} href={CONTACT.instagramUrl} />
          <Channel label="LinkedIn" value={linkedinLabel} href={CONTACT.linkedinUrl} />
        </div>
      </Reveal>
    </section>
  );
}
