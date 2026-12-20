// A shelf of variety cards under a page's own content: photo, name and "vanaf". "Andere soorten" on the variety page
// (six cards), later "Onze rhododendrons" on the substrate page. Mockup: .so-oth (tools/soort.css).
import { varieties } from '@/content/varieties';
import { VarietyCard } from './VarietyCard';
import s from './OtherVarieties.module.css';

export function OtherVarieties({ id, title, except }: { id: string; title: string; except?: string }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`}>
      <div className={['frame', 'section'].join(' ')}>
        <h2 id={`h-${id}`} className={['t-headline', s.title].join(' ')}>
          {title}
        </h2>
        <ul className={s.grid} role="list">
          {varieties
            .filter(v => v.slug !== except)
            .map(v => (
              <li key={v.slug}>
                <VarietyCard variety={v} short className={s.card} imageSizes="(min-width: 1100px) 15vw, (min-width: 600px) 31vw, 46vw" />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
