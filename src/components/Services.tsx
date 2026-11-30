import { Fragment } from 'react';
import { SERVICES, type Service } from '../data/services';
import { ServiceCard } from './ServiceCard';
import { Reveal } from './ui/MotionPrimitives';
import { SectionHeading } from './ui/SectionHeading';

interface Row {
  group?: string;
  items: Service[];
}

/** Priced services first as one row, then each `group` as its own row. */
function toRows(services: Service[]): Row[] {
  const rows: Row[] = [{ items: services.filter((s) => s.price) }];
  for (const service of services.filter((s) => !s.price)) {
    if (service.group || rows.length === 1) rows.push({ group: service.group, items: [] });
    rows[rows.length - 1].items.push(service);
  }
  return rows.filter((row) => row.items.length > 0);
}

/** Desktop: split 12 columns evenly per row. Tablet: two per row, first one wide if the count is odd. */
function spanFor(count: number, index: number): string {
  const desktop = count === 1 ? 's12' : count === 2 ? 's6' : count === 3 ? 's4' : count === 4 ? 's3' : 's4';
  const tablet = count % 2 === 1 && index === 0 ? 't6' : 't3';
  return `${desktop} ${tablet}`;
}

export function Services() {
  const rows = toRows(SERVICES);

  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="What I do."
          />
        </Reveal>

        <Reveal className="bento">
          {rows.map((row, rowIndex) => (
            <Fragment key={row.group ?? `row-${rowIndex}`}>
              {row.group && <div className="svc-group">{row.group}</div>}
              {row.items.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  className={service.price ? 's6 t6' : spanFor(row.items.length, i)}
                />
              ))}
            </Fragment>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
