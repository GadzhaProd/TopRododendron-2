// A chosen day in words: "za 9 januari".
import { calendar } from '@/content/pages/bestellen';
import { parseDay } from '@/lib/checkout/dates';

export function dayWords(iso: string): string {
  const d = parseDay(iso);
  return d ? `${calendar.days[d.getDay()]} ${d.getDate()} ${calendar.months[d.getMonth()]}` : '';
}
