import { useState, type FormEvent } from 'react';
import { Select, type SelectGroup } from './ui/Select';
import { WhatsAppIcon } from './ui/WhatsAppIcon';
import { SERVICES } from '../data/services';
import { buildWhatsAppLink } from '../lib/whatsapp';

/** Services grouped the same way as the Services section (Websites, Software & growth, Video & design). */
const SERVICE_GROUPS: SelectGroup[] = SERVICES.reduce<SelectGroup[]>((groups, service) => {
  if (service.group || groups.length === 0) groups.push({ label: service.group, options: [] });
  groups[groups.length - 1].options.push(service.name);
  return groups;
}, []);

type FieldName = 'name' | 'phone' | 'email' | 'service' | 'description';
type Values = Record<FieldName, string>;

const EMPTY: Values = { name: '', phone: '', email: '', service: '', description: '' };

const RULES: Record<FieldName, (value: string) => string | null> = {
  name: (v) => (v.trim().length >= 2 ? null : 'Enter your name.'),
  phone: (v) =>
    /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? null : 'Enter a valid 10-digit Indian mobile number.',
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'Enter a valid email address.'),
  service: (v) => (v ? null : 'Choose the service you need.'),
  description: (v) =>
    v.trim().length >= 15 ? null : 'Tell me a little more about your project (at least 15 characters).',
};

const FIELD_ORDER: FieldName[] = ['name', 'phone', 'email', 'service', 'description'];

/**
 * Validates the enquiry, then opens WhatsApp with the details typed in.
 * Nothing is sent from the website itself: the visitor presses send in WhatsApp.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  const update = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: RULES[name](value) ?? undefined }));
  };

  const validateField = (name: FieldName) => {
    if (!values[name]) return;
    setErrors((current) => ({ ...current, [name]: RULES[name](values[name]) ?? undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<FieldName, string>> = {};
    for (const name of FIELD_ORDER) {
      const message = RULES[name](values[name]);
      if (message) nextErrors[name] = message;
    }
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      document.getElementById(`f-${firstInvalid}`)?.focus();
      return;
    }

    const message = [
      `Hi Mariselvam, I'm ${values.name.trim()}.`,
      '',
      `Service: ${values.service}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      `Project: ${values.description.trim()}`,
    ].join('\n');

    const url = buildWhatsAppLink(message);
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    setOpenedUrl(url);
  };

  const fieldProps = (name: FieldName) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
    onBlur: () => validateField(name),
  });

  const error = (name: FieldName) =>
    errors[name] ? (
      <span className="err" id={`e-${name}`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="row2">
        <div className={`field ${errors.name ? 'invalid' : ''}`}>
          <label htmlFor="f-name">Name</label>
          <input {...fieldProps('name')} autoComplete="name" onChange={(e) => update('name', e.target.value)} />
          {error('name')}
        </div>
        <div className={`field ${errors.phone ? 'invalid' : ''}`}>
          <label htmlFor="f-phone">Phone</label>
          <input
            {...fieldProps('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            onChange={(e) => update('phone', e.target.value)}
          />
          {error('phone')}
        </div>
      </div>

      <div className={`field ${errors.email ? 'invalid' : ''}`}>
        <label htmlFor="f-email">Email</label>
        <input {...fieldProps('email')} type="email" autoComplete="email" onChange={(e) => update('email', e.target.value)} />
        {error('email')}
      </div>

      <div className={`field ${errors.service ? 'invalid' : ''}`}>
        <label htmlFor="f-service">Required service</label>
        <Select
          id="f-service"
          value={values.service}
          placeholder="Choose a service"
          groups={SERVICE_GROUPS}
          onChange={(value) => update('service', value)}
          onBlur={() => validateField('service')}
          invalid={Boolean(errors.service)}
          describedBy={errors.service ? 'e-service' : undefined}
        />
        {error('service')}
      </div>

      <div className={`field ${errors.description ? 'invalid' : ''}`}>
        <label htmlFor="f-description">Project description</label>
        <textarea
          {...fieldProps('description')}
          placeholder="What do you need, and by when?"
          onChange={(e) => update('description', e.target.value)}
        />
        {error('description')}
      </div>

      <button type="submit" className="btn btn-primary justify-self-start">
        <WhatsAppIcon />
        Send on WhatsApp
      </button>
      <p className="form-note">Opens WhatsApp with your details filled in.</p>

      {openedUrl && (
        <p className="form-status" role="status">
          WhatsApp opened in a new tab. Press send there. Didn't open?{' '}
          <a className="underline underline-offset-2" href={openedUrl} target="_blank" rel="noopener noreferrer">
            open WhatsApp here
          </a>
          .
        </p>
      )}
    </form>
  );
}
