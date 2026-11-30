import { ArrowRight } from 'lucide-react';
import type { Service } from '../data/services';
import { WhatsAppButton, buttonClass } from './ui/Button';

/** "See work" jumps to the related project card, or to the gallery with the right filter on. */
function SeeWork({ service }: { service: Service }) {
  const { href, filter, project } = service.work;
  return (
    <a
      className={buttonClass('ghost', true)}
      href={href}
      aria-label={`See ${service.name} work`}
      onClick={() => {
        if (filter) window.dispatchEvent(new CustomEvent('creative-filter', { detail: filter }));
        if (project) window.dispatchEvent(new CustomEvent('open-project', { detail: project }));
      }}
    >
      See work <ArrowRight aria-hidden="true" />
    </a>
  );
}

export function ServiceCard({ service, className = '' }: { service: Service; className?: string }) {
  if (service.price) {
    return (
      <article className={`card svc svc-feat ${className}`}>
        <div className="top">
          <div>
            <span className="label">Fixed price</span>
            <h3 className="mt-2.5">{service.name}</h3>
          </div>
          <div className="text-right">
            <span className="label justify-end">Starting at</span>
            <div className="big-price mt-1.5">{service.price}</div>
          </div>
        </div>
        <p>{service.description}</p>
        {service.included && <div className="incl">{service.included}</div>}
        <ul className="svc-list">
          {service.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <WhatsAppButton message={service.whatsappMessage} small>
          Enquire on WhatsApp
        </WhatsAppButton>
      </article>
    );
  }

  return (
    <article className={`card svc ${className}`}>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <ul className="svc-inline" aria-label="Includes">
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <SeeWork service={service} />
    </article>
  );
}
