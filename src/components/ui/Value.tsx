import { isPlaceholder } from '../../lib/whatsapp';

/** Shows a value, or a dashed placeholder chip while it is still {{LIKE_THIS}}. */
export function Value({ value }: { value: string }) {
  if (isPlaceholder(value)) return <span className="ph">{value || '{{TO_ADD}}'}</span>;
  return <>{value}</>;
}
