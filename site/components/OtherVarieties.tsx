// A shelf of variety cards under a page's own content: photo, name and "vanaf". "Andere soorten" on the variety page
// (six cards) and "Onze rhododendrons" on the substrate page (all seven). Mockup: .so-oth (tools/soort.css,
// tools/substraat.css).
import { varieties } from '@/content/varieties';
import { EqualNames } from './home/EqualNames';
import { VarietyCard } from './VarietyCard';
import s from './OtherVarieties.module.css';

export function OtherVarieties({ id, title, except }: { id: string; title: string; except?: string }) {
  const shelf = varieties.filter(v => v.slug !== except);
  // all seven: one row from 1100 px, below that the last one stands in the middle
  const seven = shelf.length === 7;
  return (
    <section id={id} aria-labelledby={`h-${id}`}>
      <div className={['frame', 'section'].join(' ')}>
        <h2 id={`h-${id}`} className={['t-headline', s.title].join(' ')}>
          {title}
        </h2>
        <EqualNames list className={seven ? `${s.grid} ${s.seven}` : s.grid}>
          {shelf.map(v => (
            <li key={v.slug}>
              <VarietyCard
                variety={v}
                short
                className={s.card}
                imageSizes={`(min-width: 1100px) ${seven ? 13 : 15}vw, (min-width: 600px) 31vw, 46vw`}
              />
            </li>
          ))}
        </EqualNames>
      </div>
    </section>
  );
}
