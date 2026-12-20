// "Hoe het werkt" (#hoe): the field photo edge to edge with the heading above it and the four steps under it.

import Image from 'next/image';
import { steps as copy } from '@/content/pages/home';
import s from './Steps.module.css';

export function Steps() {
  return (
    <section id="hoe" className={s.steps} aria-labelledby="h-hoe">
      <div className={['frame', s.head].join(' ')}>
        <h2 id="h-hoe" className="t-headline">
          <span>{copy.title[0]} </span>
          <span>{copy.title[1]}</span>
        </h2>
      </div>
      <div className={s.band}>
        <Image src={copy.photo.src} alt={copy.photo.alt} fill sizes="100vw" />
      </div>
      <div className={['frame', s.route].join(' ')}>
        <ol className={s.list}>
          {copy.items.map((item, i) => (
            <li key={item.title}>
              <h3 className="t-title">{item.title}</h3>
              <p>{item.text}</p>
              {i === copy.items.length - 1 ? (
                <p className={s.pickup}>
                  {copy.pickup.label}{' '}
                  <a href={copy.pickup.link.href} target="_blank" rel="noopener noreferrer">
                    {copy.pickup.link.label}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
