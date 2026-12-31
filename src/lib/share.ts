/** wa.me link. `phone` is digits with country code (e.g. 919870594966); omit it to let the sender pick a chat. */
export function whatsappUrl(text: string, phone?: string): string {
  const digits = (phone ?? '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Turns a 10-digit Indian mobile number into wa.me form. Leaves numbers that already carry a country code alone. */
export function toWhatsappNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

/** "9870594966" → "98705 94966" */
export function prettyPhone(n: string): string {
  const d = n.replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0, 5)} ${d.slice(5)}` : n;
}
