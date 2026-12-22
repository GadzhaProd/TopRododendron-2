'use client';
// The hedge calculator (#haag): a hedge in metres, or a group or border by its shape, becomes a number of plants, a
// price and, if wanted, bags of substrate, shown on a sheet beside the questions (below them on the phone). It starts
// empty (owner, 22 Dec): until the measures, the variety and the size are chosen the sheet says what is still open, and
// there is no number of plants and no sum anywhere. On the phone a small bar then carries the total wherever it covers
// no choice and no price. The arithmetic: lib/calculator.ts; texts and norms: content/pages/home.ts.

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { calculator as copy } from '@/content/pages/home';
import { btw } from '@/content/shop';
import { sizeSlots, substrate, varieties } from '@/content/varieties';
import { emptyChoice, extent, figure, MAX, measure, MIN, missing, plan, stepped, withVariety, type Choice, type Field } from '@/lib/calculator';
import { cart, MAX_QTY, useCart } from '@/lib/cart';
import { euro, nbsp } from '@/lib/format';
import { Button, buttonClass } from '../Button';
import { ChoiceTile } from '../Choice';
import { MinusIcon, PlusIcon } from '../icons';
import s from './Calculator.module.css';

function Measure({ label, value, field, onChange, describedBy }: { label: string; value: string; field: Field; onChange: (text: string) => void; describedBy: string }) {
  const id = useId();
  const v = measure(value, field);
  const example = copy.examples[field];
  return (
    <div className={s.measure}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <div className={s.stepper}>
        <button type="button" aria-label={copy.fields.less(label)} disabled={v == null || v <= MIN} onClick={() => onChange(stepped(value, field, -1))}>
          <MinusIcon />
        </button>
        <span className={s.value} style={{ '--n': value.length } as CSSProperties}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={example}
            value={value}
            aria-describedby={describedBy}
            onChange={e => onChange(e.target.value)}
            onBlur={() => onChange(v == null ? '' : figure(v))}
          />
          {value ? <i aria-hidden="true">{copy.unit}</i> : null}
        </span>
        <button type="button" aria-label={copy.fields.more(label)} disabled={v != null && v >= MAX[field]} onClick={() => onChange(stepped(value, field, 1))}>
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}

export function Calculator() {
  const [choice, setChoice] = useState<Choice>(emptyChoice);
  const { mode, shape, texts, variety: varietyIndex, slot, withSubstrate } = choice;
  const set = (part: Partial<Choice>) => setChoice(c => ({ ...c, ...part }));
  const setText = (field: Field) => (text: string) => setChoice(c => ({ ...c, texts: { ...c.texts, [field]: text } }));

  const id = useId();
  const bed = mode === 'border';
  const round = shape === 'rond';
  const kind = bed ? (round ? 'groep' : 'border') : 'haag';
  const prices = varietyIndex == null ? null : varieties[varietyIndex].prices;
  const size = slot == null ? null : sizeSlots[slot];
  const area = bed ? extent(choice) : null;

  const p = plan(choice);
  const done = p != null;
  const openText = done ? '' : copy.openText(missing(choice).map(m => copy.open[m]));
  const sentence = p
    ? copy.said({
        plants: p.plants,
        variety: p.variety.name,
        min: p.size.min,
        max: p.size.max,
        what: bed ? copy.saidBed(shape, figure(p.extent)) : copy.saidHedge(figure(p.extent)),
        bags: p.bags,
        total: euro(p.total),
      })
    : '';
  const largest = sizeSlots[sizeSlots.length - 1].max;
  const substrateHint = copy.substrateHint(substrate.bag, euro(substrate.price));

  /* the result in one sentence for a screen reader, a moment after the last change; silent when the page loads */
  const [said, setSaid] = useState('');
  const lastSaid = useRef(sentence);
  useEffect(() => {
    if (sentence === lastSaid.current) return;
    const t = setTimeout(() => {
      lastSaid.current = sentence;
      setSaid(sentence);
    }, 600);
    return () => clearTimeout(t);
  }, [sentence]);

  /* into the cart: the button answers, the line under it says what was added (until the next change) and the header cart
     counts; the cart itself stays closed, as in the mockup */
  const inCart = useCart();
  const [added, setAdded] = useState(false);
  const [status, setStatus] = useState({ for: '', text: '' });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const add = () => {
    if (!p) return;
    const line = inCart.lines.find(l => l.slug === p.variety.slug && l.sizeId === p.size.id);
    // the cart holds at most MAX_QTY of a line: say what really went in
    const newPlants = Math.min(p.plants, MAX_QTY - (line?.qty ?? 0));
    const newBags = Math.min(p.bags, MAX_QTY - inCart.bags);
    cart.addPlants(p.variety.slug, p.size.id, p.plants);
    cart.addBags(p.bags);
    timers.current.forEach(clearTimeout);
    setStatus({ for: sentence, text: '' });
    setAdded(true);
    timers.current = [
      // emptied first, so a screen reader announces the same words again on a second tap
      setTimeout(() => setStatus({ for: sentence, text: copy.addedStatus(newPlants, newBags) }), 60),
      setTimeout(() => setAdded(false), 2000),
    ];
  };

  /* phone: a small bar with the total and the way to the sheet. Only with a result, and never from the first choice to the
     end of the sheet: there it would lie over a choice or a price. So it stands over the block before the calculator and its
     heading (not over the cards and prices before that), and for one screen after the sheet */
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLAnchorElement>(null);
  const [bar, setBar] = useState(false);
  useEffect(() => {
    if (!done) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const [section, first, sheet, el] = [sectionRef.current, firstRef.current, sheetRef.current, barRef.current];
      if (!section || !first || !sheet || !el) return;
      const height = window.innerHeight;
      const before = (section.previousElementSibling ?? section).getBoundingClientRect();
      // the top of the bar when it is shown (its own box moves while it fades)
      const top = height - (parseFloat(getComputedStyle(el).bottom) || 0) - el.offsetHeight;
      const above = first.getBoundingClientRect().top >= height && before.top <= top;
      const below = sheet.getBoundingClientRect().bottom <= 0 && section.getBoundingClientRect().bottom > -height;
      setBar(above || below);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    ask();
    const resized = new ResizeObserver(ask);
    if (sectionRef.current) resized.observe(sectionRef.current);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      setBar(false);
    };
  }, [done]);

  return (
    <section id="haag" className={s.calc} aria-labelledby="h-haag" ref={sectionRef}>
      <div className={['frame', s.in].join(' ')}>
        <div className={s.ask}>
          <h2 id="h-haag" className="t-headline">
            <span className={s.block}>{copy.title[0]} </span>
            <span className={s.block}>
              {copy.title[1]} {copy.kind[kind]}?
            </span>
          </h2>
          <p className={['t-lead', s.intro].join(' ')}>{copy.intro}</p>

          <fieldset className={s.set}>
            <legend className="sr-only">{copy.modeLegend}</legend>
            <div className={s.row} ref={firstRef}>
              {copy.modes.map(m => (
                <ChoiceTile key={m.id} name={`${id}-mode`} value={m.id} label={m.label} checked={mode === m.id} onChange={() => set({ mode: m.id })} />
              ))}
            </div>
          </fieldset>

          {!bed ? (
            <div className={s.group}>
              <Measure label={copy.fields.length} field="length" value={texts.length} onChange={setText('length')} describedBy={`${id}-len`} />
              <p className={s.hint} id={`${id}-len`}>
                {copy.lengthHint}
              </p>
            </div>
          ) : (
            <div className={s.group}>
              <fieldset className={[s.set, s.shape].join(' ')}>
                <legend>{copy.shapeLegend}</legend>
                <div className={s.row}>
                  {copy.shapes.map(x => (
                    <ChoiceTile key={x.id} name={`${id}-shape`} value={x.id} label={x.label} checked={shape === x.id} onChange={() => set({ shape: x.id })} />
                  ))}
                </div>
              </fieldset>
              {round ? (
                <div className={s.measures}>
                  <Measure label={copy.fields.diameter} field="diameter" value={texts.diameter} onChange={setText('diameter')} describedBy={`${id}-bed`} />
                </div>
              ) : (
                <div className={s.measures} role="group" aria-label={copy.measuresLabel}>
                  <Measure label={copy.fields.bedLength} field="bedLength" value={texts.bedLength} onChange={setText('bedLength')} describedBy={`${id}-bed`} />
                  <span className={s.times} aria-hidden="true">
                    ×
                  </span>
                  <Measure label={copy.fields.bedWidth} field="bedWidth" value={texts.bedWidth} onChange={setText('bedWidth')} describedBy={`${id}-bed`} />
                </div>
              )}
              {area == null ? null : (
                <p className={['t-lead', s.area].join(' ')}>
                  = <b>{figure(area)}</b>&nbsp;{copy.areaUnit}
                </p>
              )}
              <p className={[s.hint, s.long].join(' ')} id={`${id}-bed`}>
                {copy.bedHint}
                {round ? ` ${copy.ovalHint}` : ''}
              </p>
            </div>
          )}

          <fieldset className={s.set}>
            <legend>{copy.varietyLegend}</legend>
            <div className={[s.row, s.varieties].join(' ')}>
              {varieties.map((v, i) => (
                <ChoiceTile
                  key={v.slug}
                  name={`${id}-variety`}
                  value={v.slug}
                  label={v.name}
                  tint={v.glow}
                  checked={varietyIndex === i}
                  onChange={() => setChoice(c => withVariety(c, i))}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className={[s.set, s.sizes].join(' ')}>
            <legend>{prices ? copy.sizeLegend : copy.sizeLegendOpen}</legend>
            {/* all five sizes until a variety is chosen; then the ones it is sold in, each with its price */}
            <div className={s.sizeGrid} data-n={prices ? prices.filter(x => x != null).length : sizeSlots.length}>
              {sizeSlots.map((x, i) =>
                prices && prices[i] == null ? null : (
                  <ChoiceTile
                    key={x.id}
                    name={`${id}-size`}
                    value={x.id}
                    label={x.label}
                    sub={prices ? euro(prices[i] as number) : undefined}
                    tick="corner"
                    checked={slot === i}
                    onChange={() => set({ slot: i })}
                  />
                ),
              )}
            </div>
            <p className={s.hint}>{size ? copy.sizeNote(size.min, size.max) : copy.sizeNoteOpen}</p>
          </fieldset>

          <fieldset className={s.set}>
            <legend>{copy.substrateLegend}</legend>
            <div className={s.row}>
              <ChoiceTile name={`${id}-substrate`} value="1" label={copy.substrateYes} checked={withSubstrate} onChange={() => set({ withSubstrate: true })} />
              <ChoiceTile name={`${id}-substrate`} value="0" label={copy.substrateNo} checked={!withSubstrate} onChange={() => set({ withSubstrate: false })} />
            </div>
            <p className={[s.hint, s.long].join(' ')}>
              {substrateHint.before}
              <Link href={copy.guaranteeHref}>{substrateHint.link}</Link>
              {substrateHint.after}
            </p>
          </fieldset>
        </div>

        <div className={s.sheet} id="sx-res" ref={sheetRef}>
          <p className={['t-title', s.sheetTitle].join(' ')}>
            {!p ? copy.titleOpen[kind] : bed ? copy.titleBed(shape, figure(p.extent)) : copy.titleHedge(figure(p.extent))}
          </p>
          {p ? (
            <>
              <p className={s.chosen}>
                {p.variety.name}, {p.size.label}
              </p>
              <p className={s.norm}>
                {copy.normLead[kind]}: {(bed ? copy.perSquareMetre : copy.perMetre)(figure(p.density), p.density === 1)}
                {p.density === 1 && !bed ? '' : copy.apart(p.apart)}. {copy.denser(copy.kind[kind])} <Link href={copy.guide.href}>{copy.guide.label}</Link>
              </p>
              <dl className={s.lines}>
                <div>
                  <dt>
                    {p.plants} {copy.plantWord(p.plants)}
                    <small>{copy.eachPlant(euro(p.price))}</small>
                  </dt>
                  <dd>{euro(p.plantsSum)}</dd>
                </div>
                {p.bags ? (
                  <div>
                    <dt>
                      {p.bags} {copy.bagWord(p.bags)} {copy.substrateLine}
                      <small>{copy.eachBag(euro(substrate.price), substrate.bag)}</small>
                    </dt>
                    <dd>{euro(p.bagsSum)}</dd>
                  </div>
                ) : null}
                <div className={s.total}>
                  <dt>
                    {copy.total}
                    <small>{btw.inclExcl}</small>
                  </dt>
                  <dd className="t-headline">{euro(p.total)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className={s.open} id={`${id}-open`}>
              {openText}
            </p>
          )}
          {/* the words above say why the button waits */}
          <Button block className={s.add} disabled={!p} aria-describedby={p ? undefined : `${id}-open`} onClick={add}>
            {added ? copy.added : copy.add}
          </Button>
          <p className={s.status} role="status">
            {p && status.for === sentence ? status.text : ''}
          </p>
          {p ? (
            <dl className={s.info}>
              <div>
                <dt>{copy.info.delivery.label}</dt>
                <dd>{copy.info.delivery.text}</dd>
              </div>
              <div>
                <dt>{copy.info.pickup.label}</dt>
                <dd>{copy.info.pickup.text}</dd>
              </div>
              {p.variety.range.max > largest ? (
                <div>
                  <dt>{copy.info.larger.label}</dt>
                  <dd>
                    {copy.info.larger.before(p.variety.range.max)}{' '}
                    <a href={copy.info.larger.whatsapp.href} target="_blank" rel="noopener noreferrer">
                      {copy.info.larger.whatsapp.label}
                    </a>{' '}
                    {copy.info.larger.middle} <a href={copy.info.larger.call.href}>{nbsp(copy.info.larger.call.label)}</a>
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </div>
        <p className="sr-only" aria-live="polite">
          {said}
        </p>
      </div>

      {p ? (
        <a ref={barRef} className={[s.mini, bar ? s.on : ''].join(' ')} href="#sx-res" data-sticky>
          <span className={s.sum}>
            <b>{euro(p.total)}</b>
            <i>
              {p.plants} {copy.plantWord(p.plants)}
            </i>
          </span>
          <em className={buttonClass('compact', false, s.go)}>{copy.mini}</em>
        </a>
      ) : null}
    </section>
  );
}
