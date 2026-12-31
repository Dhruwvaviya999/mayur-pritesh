import { useSearchParams } from 'react-router-dom';
import { wedding, type Day } from '../data/wedding';

/**
 * Which days a guest is invited to. The link says it: `/?days=both` opens the whole programme,
 * and a link without it shows the wedding day only, so a forwarded or shortened link never
 * reveals the first day by mistake. The choice stays in the address (not in storage), so it
 * survives a refresh and two different links can be opened one after the other.
 */
const PARAM = 'days';
const BOTH = 'both';

export function useBothDays(): boolean {
  const [params] = useSearchParams();
  return params.get(PARAM) === BOTH;
}

/** The days a guest sees: all of them, or only the wedding day. */
export function invitedDays(both: boolean): Day[] {
  return both ? wedding.days : wedding.days.filter((d) => d.date === wedding.weddingDate);
}

/** Marks a link's parameters for guests invited to both days. Wedding-only links carry nothing. */
export function setBothDays(params: URLSearchParams, both: boolean): void {
  if (both) params.set(PARAM, BOTH);
}

/** A route inside the site, keeping the guest's invitation ("/details" or "/details?days=both"). */
export function withDays(path: string, both: boolean): string {
  return both ? `${path}?${PARAM}=${BOTH}` : path;
}
