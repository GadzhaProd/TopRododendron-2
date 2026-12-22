'use client';
// The hedge calculator (#haag): a hedge in metres, or a group or border by its shape, becomes a number of plants, a
// price and, if wanted, bags of substrate, shown on a sheet beside the questions (below them on the phone, with a small
// total bar while the questions fill the screen). Norms and texts: content/pages/home.ts; prices: content/varieties.ts.

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { calculator as copy, norms } from '@/content/pages/home';
import { btw } from '@/content/shop';
import { sizeSlots, substrate, varieties } from '@/content/varieties';
import { cart, MAX_QTY, useCart } from '@/lib/cart';
import { euro, nbsp } from '@/lib/format';
import { Button } from '../Button';
import { ChoiceTile } from '../Choice';
import { MinusIcon, PlusIcon } from '../icons';
import s from './Calculator.module.css';

type Mode = (typeof copy.modes)[number]['id'];
type Shape = (typeof copy.shapes)[number]['id'];
type Field = 'length' | 'diameter' | 'bedLength' | 'bedWidth';

const num = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 });
const { min, length: maxLength, bed: maxBed } = norms.limits;
const MAX: Record<Field, number> = { length: maxLength, diameter: maxBed, bedLength: maxBed, bedWidth: maxBed };

/** A typed measure: digits with one optional decimal (comma or point); a point before three digits is a thousands mark. */
function parse(text: string) {
  const m = /^\d+(?:[.,]\d*)?/.exec(text.replace(/\s/g, '').replace(/\.(?=\d{3}(?:\D|$))/g, ''));
  return m ? parseFloat(m[0].replace(',', '.')) : NaN;
}

/** The number the calculation uses: inside the limits, in half metres. */
function measure(text: string, field: Field) {
  const v = parse(text);
  return Math.min(MAX[field], Math.max(min, Math.round((Number.isNaN(v) ? min : v) * 2) / 2));
}

function Measure({ label, value, field, onChange, describedBy }: { label: string; value: string; field: Field; onChange: (text: string) => void; describedBy: string }) {
  const id = useId();
  const step = (by: number) => onChange(num.format(measure(String(measure(value, field) + by), field)));
  return (
    <div className={s.measure}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <div className={s.stepper}>
        <button type="button" aria-label={copy.fields.less(label)} onClick={() => step(-1)}>
          <MinusIcon />
        </button>
        <span className={s.value} style={{ '--n': Math.max(1, value.length) } as CSSProperties}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            aria-describedby={describedBy}
            onChange={e => onChange(e.target.value)}
            onBlur={() => onChange(num.format(measure(value, field)))}
          />
          <i aria-hidden="true">{copy.unit}</i>
        </span>
        <button type="button" aria-label={copy.fields.more(label)} onClick={() => step(1)}>
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}

export function Calculator() {
  const [mode, setMode] = useState<Mode>('haag');
  const [shape, setShape] = useState<Shape>('rond');
  const [texts, setTexts] = useState<Record<Field, string>>(() => ({
    length: num.format(norms.start.length),
    diameter: num.format(norms.start.diameter),
    bedLength: num.format(norms.start.bedLength),
    bedWidth: num.format(norms.start.bedWidth),
  }));
  const [varietyIndex, setVarietyIndex] = useState(0);
  const [slot, setSlot] = useState<number>(norms.start.slot);
  const [withSubstrate, setWithSubstrate] = useState(false);

  const id = useId();
  const variety = varieties[varietyIndex];
  const size = sizeSlots[slot];
  const price = variety.prices[slot] as number;
  const bed = mode === 'border';
  const round = shape === 'rond';

  const length = measure(texts.length, 'length');
  const area = round ? (Math.PI * measure(texts.diameter, 'diameter') ** 2) / 4 : measure(texts.bedLength, 'bedLength') * measure(texts.bedWidth, 'bedWidth');
  const density = (bed ? norms.perSquareMetre : norms.perMetre)[slot];
  const plants = Math.ceil((bed ? area : length) * density - 1e-9);
  const plantsSum = plants * price;
  const bags = withSubstrate ? plants : 0;
  const bagsSum = bags * substrate.price;
  const total = plantsSum + bagsSum;

  const kind = bed ? (round ? 'groep' : 'border') : 'haag';
  const apart = Math.round(100 / (bed ? Math.sqrt(density) : density) / 5) * 5;
  const spacing =
    (bed ? copy.perSquareMetre : copy.perMetre)(num.format(density), density === 1) + (density === 1 && !bed ? '' : copy.apart(apart));
  const title = bed ? copy.titleBed(shape, num.format(area)) : copy.titleHedge(num.format(length));
  const sentence = copy.said({
    plants,
    variety: variety.name,
    min: size.min,
    max: size.max,
    what: bed ? copy.saidBed(shape, num.format(area)) : copy.saidHedge(num.format(length)),
    bags,
    total: euro(total),
  });
  const largest = sizeSlots[sizeSlots.length - 1].max;
  const substrateHint = copy.substrateHint(substrate.bag, euro(substrate.price));

  const setText = (field: Field) => (text: string) => setTexts(t => ({ ...t, [field]: text }));
  const pickVariety = (i: number) => {
    setVarietyIndex(i);
    // the chosen size stays; where the new variety is not sold in it, 50–60 cm
    if (varieties[i].prices[slot] == null) setSlot(norms.fallbackSlot);
  };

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
    const line = inCart.lines.find(l => l.slug === variety.slug && l.sizeId === size.id);
    // the cart holds at most MAX_QTY of a line: say what really went in
    const newPlants = Math.min(plants, MAX_QTY - (line?.qty ?? 0));
    const newBags = Math.min(bags, MAX_QTY - inCart.bags);
    cart.addPlants(variety.slug, size.id, plants);
    cart.addBags(bags);
    timers.current.forEach(clearTimeout);
    setStatus({ for: sentence, text: '' });
    setAdded(true);
    timers.current = [
      // emptied first, so a screen reader announces the same words again on a second tap
      setTimeout(() => setStatus({ for: sentence, text: copy.addedStatus(newPlants, newBags) }), 60),
      setTimeout(() => setAdded(false), 2000),
    ];
  };

  /* phone: a small bar with the total, only while the questions fill the upper part of the screen and the sheet is not
     in view */
  const askRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);
  useEffect(() => {
    const ask = askRef.current;
    const sheet = sheetRef.current;
    if (!ask || !sheet) return;
    const seen = { ask: false, sheet: false };
    const watch = (el: Element, key: keyof typeof seen, rootMargin: string) => {
      const io = new IntersectionObserver(
        es => {
          seen[key] = es[es.length - 1].isIntersecting;
          setBar(seen.ask && !seen.sheet);
        },
        { rootMargin },
      );
      io.observe(el);
      return io;
    };
    const a = watch(ask, 'ask', '-96px 0px -45% 0px');
    const b = watch(sheet, 'sheet', '0px 0px -10px 0px');
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  return (
    <section id="haag" className={s.calc} aria-labelledby="h-haag">
      <div className={['frame', s.in].join(' ')}>
        <div className={s.ask} ref={askRef}>
          <h2 id="h-haag" className="t-headline">
            <span className={s.block}>{copy.title[0]} </span>
            <span className={s.block}>
              {copy.title[1]} {copy.kind[kind]}?
            </span>
          </h2>
          <p className={['t-lead', s.intro].join(' ')}>{copy.intro}</p>

          <fieldset className={s.set}>
            <legend className="sr-only">{copy.modeLegend}</legend>
            <div className={s.row}>
              {copy.modes.map(m => (
                <ChoiceTile key={m.id} name={`${id}-mode`} value={m.id} label={m.label} checked={mode === m.id} onChange={() => setMode(m.id)} />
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
                    <ChoiceTile key={x.id} name={`${id}-shape`} value={x.id} label={x.label} checked={shape === x.id} onChange={() => setShape(x.id)} />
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
              <p className={['t-lead', s.area].join(' ')}>
                = <b>{num.format(area)}</b>&nbsp;{copy.areaUnit}
              </p>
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
                <ChoiceTile key={v.slug} name={`${id}-variety`} value={v.slug} label={v.name} checked={varietyIndex === i} onChange={() => pickVariety(i)} />
              ))}
            </div>
          </fieldset>

          <fieldset className={[s.set, s.sizes].join(' ')}>
            <legend>{copy.sizeLegend}</legend>
            <div className={s.sizeGrid} data-n={variety.prices.filter(p => p != null).length}>
              {sizeSlots.map((x, i) =>
                variety.prices[i] == null ? null : (
                  <ChoiceTile
                    key={x.id}
                    name={`${id}-size`}
                    value={x.id}
                    label={x.label}
                    sub={euro(variety.prices[i] as number)}
                    tick="corner"
                    checked={slot === i}
                    onChange={() => setSlot(i)}
                  />
                ),
              )}
            </div>
            <p className={s.hint}>{copy.sizeNote(size.min, size.max)}</p>
          </fieldset>

          <fieldset className={s.set}>
            <legend>{copy.substrateLegend}</legend>
            <div className={s.row}>
              <ChoiceTile name={`${id}-substrate`} value="1" label={copy.substrateYes} checked={withSubstrate} onChange={() => setWithSubstrate(true)} />
              <ChoiceTile name={`${id}-substrate`} value="0" label={copy.substrateNo} checked={!withSubstrate} onChange={() => setWithSubstrate(false)} />
            </div>
            <p className={[s.hint, s.long].join(' ')}>
              {substrateHint.before}
              <Link href={copy.guaranteeHref}>{substrateHint.link}</Link>
              {substrateHint.after}
            </p>
          </fieldset>
        </div>

        <div className={s.sheet} id="sx-res" ref={sheetRef}>
          <p className={['t-title', s.sheetTitle].join(' ')}>{title}</p>
          <p className={s.chosen}>
            {variety.name}, {size.label}
          </p>
          <p className={s.norm}>
            {copy.normLead[kind]}: {spacing}. {copy.denser(copy.kind[kind])} <Link href={copy.guide.href}>{copy.guide.label}</Link>
          </p>
          <dl className={s.lines}>
            <div>
              <dt>
                {plants} {copy.plantWord(plants)}
                <small>{copy.eachPlant(euro(price))}</small>
              </dt>
              <dd>{euro(plantsSum)}</dd>
            </div>
            {withSubstrate ? (
              <div>
                <dt>
                  {bags} {copy.bagWord(bags)} {copy.substrateLine}
                  <small>{copy.eachBag(euro(substrate.price), substrate.bag)}</small>
                </dt>
                <dd>{euro(bagsSum)}</dd>
              </div>
            ) : null}
            <div className={s.total}>
              <dt>
                {copy.total}
                <small>{btw.inclExcl}</small>
              </dt>
              <dd className="t-headline">{euro(total)}</dd>
            </div>
          </dl>
          <Button block className={s.add} onClick={add}>
            {added ? copy.added : copy.add}
          </Button>
          <p className={s.status} role="status">
            {status.for === sentence ? status.text : ''}
          </p>
          <dl className={s.info}>
            <div>
              <dt>{copy.info.delivery.label}</dt>
              <dd>{copy.info.delivery.text}</dd>
            </div>
            <div>
              <dt>{copy.info.pickup.label}</dt>
              <dd>{copy.info.pickup.text}</dd>
            </div>
            {variety.range.max > largest ? (
              <div>
                <dt>{copy.info.larger.label}</dt>
                <dd>
                  {copy.info.larger.before(variety.range.max)}{' '}
                  <a href={copy.info.larger.whatsapp.href} target="_blank" rel="noopener noreferrer">
                    {copy.info.larger.whatsapp.label}
                  </a>{' '}
                  {copy.info.larger.middle} <a href={copy.info.larger.call.href}>{nbsp(copy.info.larger.call.label)}</a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
        <p className="sr-only" aria-live="polite">
          {said}
        </p>
      </div>

      <a className={[s.mini, bar ? s.on : ''].join(' ')} href="#sx-res" data-sticky>
        <span>
          <b>{euro(total)}</b>
          <i>
            {plants} {copy.plantWord(plants)}
          </i>
        </span>
        <em>{copy.mini}</em>
      </a>
    </section>
  );
}
