// Running text with links, as content files write it: a plain string, or a list of strings and links. A link to a part of
// this page ('#snoeien') is a plain anchor, a link to another page goes through next/link, tel: and outside addresses
// are plain anchors.
import Link from 'next/link';
import { Fragment } from 'react';

export type TextLink = { text: string; href: string; external?: boolean };
export type Rich = string | (string | TextLink)[];

function Part({ part }: { part: string | TextLink }) {
  if (typeof part === 'string') return part;
  if (part.external || /^(#|tel:|mailto:)/.test(part.href))
    return (
      <a href={part.href} {...(part.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {part.text}
      </a>
    );
  return <Link href={part.href}>{part.text}</Link>;
}

export function RichText({ text }: { text: Rich }) {
  if (typeof text === 'string') return text;
  return text.map((part, i) => (
    <Fragment key={i}>
      <Part part={part} />
    </Fragment>
  ));
}
