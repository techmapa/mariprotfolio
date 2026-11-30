import type { ReactNode } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppLink } from '../../lib/whatsapp';

type Variant = 'primary' | 'ghost';

export function buttonClass(variant: Variant = 'primary', small = false, extra = ''): string {
  return ['btn', `btn-${variant}`, small ? 'btn-sm' : '', extra].filter(Boolean).join(' ');
}

interface WhatsAppButtonProps {
  message: string;
  children: ReactNode;
  variant?: Variant;
  small?: boolean;
  className?: string;
}

/** Opens WhatsApp in a new tab with `message` already typed. */
export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  small = false,
  className = '',
}: WhatsAppButtonProps) {
  return (
    <a
      className={buttonClass(variant, small, className)}
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}
