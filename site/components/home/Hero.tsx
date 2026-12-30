// The first screen: the field photo, a scrim only behind the text (mockup-decisions, "Lichter"), the H1 broken by
// meaning, the hero button and the text link to Groothandel. The header's "Bestellen" waits for [data-hero-cta].
import Link from 'next/link';
import { hero as copy } from '@/content/pages/home';
import { Button } from '../Button';
import { ArrowRightIcon } from '../icons';
import { LeadPhoto } from '../LeadPhoto';
import s from './Hero.module.css';

export function Hero() {
  const [first, second, third] = copy.title;
  return (
    <section id="hero" className={[s.hero, 'on-dark'].join(' ')} aria-labelledby="h-hero">
      {/* until the photo is there: its own colours, not a black screen */}
      <div className={s.media} style={{ backgroundImage: `url(${copy.photo.soft})` }}>
        <LeadPhoto
          src={copy.photo.src}
          alt={copy.photo.alt}
          sizes="(orientation: portrait) 180vh, 100vw"
          phone={{ src: copy.photo.phone, sizes: '75vh' }}
        />
        <div className={s.scrim} aria-hidden="true" />
      </div>
      <div className={s.in}>
        <div className={s.column}>
          <h1 id="h-hero" className="t-display">
            {first} <span className="nowrap">{second}</span> <span className={s.last}>{third}</span>
          </h1>
          <p className={['t-lead', s.lead].join(' ')}>
            {copy.lead[0]} <span className="nowrap">{copy.lead[1]}</span>
          </p>
          <div className={s.actions}>
            <Button href={copy.cta.href} variant="hero" className={s.cta} data-hero-cta>
              {copy.cta.label}
            </Button>
            <Link className={s.link} href={copy.link.href}>
              <span>{copy.link.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
