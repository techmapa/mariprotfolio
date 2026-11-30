import { CONTACT } from '../data/profile';

/** True for values still written as {{PLACEHOLDER}} or left empty. */
export function isPlaceholder(value?: string | null): boolean {
  return !value || /^\{\{.+\}\}$/.test(value.trim());
}

/**
 * WhatsApp click-to-chat link with the message pre-filled.
 * Until the real number is set in src/data/profile.ts, the link opens WhatsApp
 * without a number so the visitor can still choose a chat (useful for testing).
 */
export function buildWhatsAppLink(message: string): string {
  const text = encodeURIComponent(message);
  const number = CONTACT.whatsappNumber.replace(/\D/g, '');
  if (isPlaceholder(CONTACT.whatsappNumber) || number.length < 10) {
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${number}?text=${text}`;
}
