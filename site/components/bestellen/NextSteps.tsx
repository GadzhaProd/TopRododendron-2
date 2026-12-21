// "Na uw bestelling.": three short steps, worded for the choice; from 1024 px only (on the phone the flow is one step
// per screen and the confirmation says what follows). Mockup: section.bs-next.
import { after as copy } from '@/content/pages/bestellen';
import type { Way } from '@/lib/checkout/form';
import s from './Checkout.module.css';

export function NextSteps({ way, chosenDay, onlySubstrate }: { way: Way; chosenDay: boolean; onlySubstrate: boolean }) {
  const texts = [copy.call, copy.dig(way === 'afhalen', onlySubstrate), copy.receive(way, chosenDay)];
  return (
    <section id="bs-next" className={s.next} aria-labelledby="h-next">
      <div className="frame">
        <h2 id="h-next" className="t-subhead">
          {copy.title}
        </h2>
        <ol className={s.path} role="list">
          {copy.steps(onlySubstrate).map((title, i) => (
            <li key={title}>
              <h3 className="t-title">{title}</h3>
              <p>{texts[i]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
