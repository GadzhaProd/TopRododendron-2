// Running text with links, as content files write it: a plain string, or a list of strings and links. A link to a part of
// this page ('#snoeien') is a plain anchor, a link to another page goes through next/link, tel: and outside addresses
// are plain anchors.
// What must not come apart at the end of a line is found here and set in a span, so the texts stay plain words, without
// invisible characters: only a figure with what it counts, a price, a date, a number with the word before it. Longer
// chains (maart–april, tuinturf-substraat) may divide: kept whole they leave holes at the right edge of a phone's column.
import Link from 'next/link';
import { Fragment } from 'react';
import { MailText } from '../MailText';

export type TextLink = { text: string; href: string; external?: boolean };
export type Rich = string | (string | TextLink)[];

const FIGURE = String.raw`\d+(?:[.,:–]\d+)*`;
const UNIT = '(?:cm|m²|meter|m|liter|°C|dagen|maanden|jaar|planten|plant|zakken|zak)(?![\\p{L}\\d])';
const MONTH = '(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)';
const TOGETHER = new RegExp(
  [
    String.raw`€\s${FIGURE}`, // € 1.000
    String.raw`\d{1,2} ${MONTH}(?: \d{4})?`, // 7 december 2026
    String.raw`\d{4}\s[A-Z]{2}(?![\p{L}\d])`, // 6731 DB
    String.raw`${FIGURE}(?: (?:en|tot) ${FIGURE})?\s${UNIT}(?: per m²)?`, // 14 dagen, 1,5 tot 2,5 meter
    String.raw`${FIGURE} en ${FIGURE}`, // tussen 4,5 en 6
    String.raw`(?:artikel|KvK|pH)\s${FIGURE}\p{L}?`, // artikel 6:230p
    String.raw`\p{Lu}\p{L}+weg(?:\s\d+\p{L}?)?`, // Apeldoornseweg, Esserbroekweg 2
    String.raw`(?<![\p{L}\d])(?:[\p{L}\d]-\p{L}{2,6}|\d{2}:\d{2}–\d{2}:\d{2})(?![\p{L}\d])`, // e-mail, 09:00–13:00
    String.raw`(?<![\p{L}\d])\p{L}{1,5}- (?:en|of)(?!\p{L})`, // KvK- en
    String.raw`(?<![\p{L}\d])[\p{L}\d]{1,5} –(?= )`, // eind mei – begin juli: no line begins with the dash
  ].join('|'),
  'gu',
);

function Words({ text }: { text: string }) {
  const parts = [];
  let at = 0;
  for (const m of text.matchAll(TOGETHER)) {
    if (m.index > at) parts.push(text.slice(at, m.index));
    parts.push(
      <span key={m.index} className="nowrap">
        {m[0]}
      </span>,
    );
    at = m.index + m[0].length;
  }
  if (!at) return text;
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}

function Part({ part }: { part: string | TextLink }) {
  if (typeof part === 'string') return <Words text={part} />;
  if (part.external || /^(#|tel:|mailto:)/.test(part.href))
    return (
      <a href={part.href} {...(part.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {part.href.startsWith('mailto:') ? <MailText>{part.text}</MailText> : <Words text={part.text} />}
      </a>
    );
  return (
    <Link href={part.href}>
      <Words text={part.text} />
    </Link>
  );
}

export function RichText({ text }: { text: Rich }) {
  if (typeof text === 'string') return <Words text={text} />;
  return text.map((part, i) => (
    <Fragment key={i}>
      <Part part={part} />
    </Fragment>
  ));
}
