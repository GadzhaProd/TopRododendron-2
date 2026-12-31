'use client';
// The checkout (mockup bestellen.html, variant A «Eén rustige pagina»): the order beside the form from 1024 px; below it
// one step per screen. Nothing is sent and nothing is paid yet: "Bestellen en betalen" checks the fields, keeps a
// snapshot of the order for this tab, empties the cart and opens the confirmation.
// The rules live in lib/checkout (pure functions); the texts in content/pages/bestellen.ts.
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { calendar, details, errors as errorText, head, overview, payment, sampleAddress, sendMessage, way as wayCopy, wizard } from '@/content/pages/bestellen';
import { delivery } from '@/content/shop';
import { routes } from '@/content/site';
import { substrate } from '@/content/varieties';
import { priced, useCart } from '@/lib/cart';
import {
  ADDRESS_KEYS,
  checkField,
  fitDay,
  formatBtw,
  formatKvk,
  isFieldKey,
  orderProblems,
  parseForm,
  stepOfKey,
  stepProblems,
  STEPS,
  tidyForm,
  type CheckoutForm,
  type FieldKey,
  type Prefix,
  type Problem,
  type ProblemCode,
  type TextKey,
  type Way,
} from '@/lib/checkout/form';
import { isSaturday } from '@/lib/checkout/dates';
import { buildOrder, orderLines, orderNumber, totals } from '@/lib/checkout/order';
import { compactPostcode, formatPostcode, splitHouseNumber, splitStreet } from '@/lib/checkout/postcode';
import { Button } from '../Button';
import { ChevronRightIcon } from '../icons';
import { DayPicker } from './DayPicker';
import { DetailsStep } from './DetailsStep';
import type { Field } from './fields';
import { Head } from './Head';
import { NextSteps } from './NextSteps';
import { OverviewStep } from './OverviewStep';
import { PaymentStep } from './PaymentStep';
import { FORM_KEY, ORDER_KEY, readTab, useHydrated, writeTab } from './storage';
import { Summary, type SummaryData } from './Summary';
import { isPhoneFlow, stepHeading, useSteps } from './useSteps';
import { WayStep } from './WayStep';
import s from './Checkout.module.css';

/** fields that are written the usual way once they are left */
const FORMAT: Record<string, (v: string) => string> = { postcode: formatPostcode, kvk: formatKvk, btw: formatBtw };

export function Checkout() {
  // the cart and the kept form live in the browser: before that only the head is drawn, and .page keeps the footer down;
  // whoever stays here (no JavaScript) reads how to order without it
  if (!useHydrated())
    return (
      <div className={s.page}>
        <Head title={head.title} crumb />
        <p className={['frame', s.noForm].join(' ')}>
          <span>
            {head.noForm.text} <a href={head.noForm.call.href}>{head.noForm.call.text}</a>.
          </span>
        </p>
      </div>
    );
  return <Flow />;
}

const ADDRESS_PARTS: readonly string[] = ADDRESS_KEYS;

type Errors = Partial<Record<FieldKey | 'way', ProblemCode>>;

function readForm(): unknown {
  try {
    return JSON.parse(readTab(FORM_KEY) ?? 'null');
  } catch {
    return null;
  }
}

function focusProblem(p: Problem) {
  const el = p.key === 'way' ? document.querySelector<HTMLElement>('input[name="way"]') : document.getElementById(p.key);
  el?.focus();
}

/** a browser that filled in the field itself (a saved address) */
function autofilled(el: Element) {
  for (const name of [':autofill', ':-webkit-autofill'])
    try {
      return el.matches(name);
    } catch {
      /* the older name */
    }
  return false;
}

const message = (p: Problem) => (p.key === 'way' ? wayCopy.error : (errorText[p.key][p.code] ?? ''));

/** above the button, after a press that could not place the order; no number, it changes with every answer */
function sendText(problems: Problem[]) {
  if (!problems.length) return '';
  const [first] = problems;
  if (problems.length > 1) return sendMessage.open;
  return first.key === 'way' ? sendMessage.way : first.code === 'island' ? sendMessage.island : sendMessage.open;
}

/**
 * The cart as the order shows it. While the drawer still offers "Zet terug" for the last line, or for the last plants
 * beside substrate, the order stays as it was: otherwise one wrong tap on the bin would close the checkout or change
 * delivery into pick-up.
 */
function useOrderCart() {
  const live = useCart();
  const waits = live.undoable && (live.empty || live.onlySubstrate);
  const [kept, setKept] = useState(live.state);
  if (!waits && kept !== live.state) setKept(live.state);
  return { ...(waits ? priced(kept) : live), clear: live.clear };
}

function Flow() {
  const router = useRouter();
  const cart = useOrderCart();
  const [today] = useState(() => new Date());
  const [initial] = useState(() => fitDay(parseForm(readForm()), today));
  const [form, setForm] = useState(initial.form);
  const [dayDropped, setDayDropped] = useState(initial.saturdayDropped);
  const [errors, setErrors] = useState<Errors>({});
  /** the button was pressed and the order could not be placed; until everything is right */
  const [refused, setRefused] = useState(false);
  /** an error that appears on leaving a field or at the button, for a screen reader */
  const [said, setSaid] = useState('');
  /** the order as it was placed: the page stands still on it while the cart empties and the confirmation opens */
  const [sent, setSent] = useState<SummaryData | null>(null);
  const formRef = useRef(form);
  /** street and town that the sample postcode filled in: a new postcode or number takes them away again */
  const filled = useRef<Record<Prefix, boolean>>({ '': false, 'f-': false });
  const timer = useRef<number>(undefined);
  /** the calendar has shown that the Saturday is gone */
  const dropSeen = useRef(false);

  // substrate is not delivered (owner, 4 Dec): with substrate only, pick-up is chosen
  if (cart.onlySubstrate && form.way !== 'afhalen') {
    setForm({ ...form, way: 'afhalen' });
    setDayDropped(false);
    setErrors({ ...errors, way: undefined });
  }

  const lines = orderLines(cart, { name: substrate.name, size: substrate.bag });
  const data: SummaryData = sent ?? {
    lines,
    way: form.way,
    ...totals(lines, form.way, delivery.price),
    plants: cart.plants,
    bags: cart.bags,
    business: form.zakelijk,
  };
  const ordering = data.lines.length > 0;
  const open = refused ? orderProblems(tidyForm(form)) : [];
  if (refused && !open.length) setRefused(false);

  useEffect(() => {
    formRef.current = form;
    if (!sent) writeTab(FORM_KEY, JSON.stringify(form));
  }, [form, sent]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // on this page the drawer's "Verder naar bestellen" only closes the drawer
  useEffect(() => {
    const stay = (e: MouseEvent) => {
      // the export writes links with a trailing slash ("/bestellen/")
      const link = (e.target as Element).closest?.('#winkelwagen a[href]');
      if (link instanceof HTMLAnchorElement && link.pathname.replace(/\/$/, '') === routes.bestellen) e.preventDefault();
    };
    document.addEventListener('click', stay, true);
    return () => document.removeEventListener('click', stay, true);
  }, []);

  const mark = (key: FieldKey, value: string) => {
    const code = checkField(key, value) ?? undefined;
    setErrors(e => ({ ...e, [key]: code }));
    return code;
  };

  const type = (key: TextKey, value: string, el: Element) => {
    const pre: Prefix = key.startsWith('f-') ? 'f-' : '';
    const part = key.slice(pre.length);
    const next: CheckoutForm = { ...form, [key]: value };
    if ((part === 'postcode' || part === 'huisnr') && filled.current[pre]) {
      next[`${pre}straat`] = '';
      next[`${pre}plaats`] = '';
      filled.current[pre] = false;
    }
    if (part === 'straat' || part === 'plaats') filled.current[pre] = false;
    setForm(next);
    setSaid('');
    if (isFieldKey(key) && errors[key]) mark(key, value);
    // a saved address arrives with its number in the street; by hand that waits until the field is left
    if (part === 'straat') window.setTimeout(() => autofilled(el) && moveNumber(pre), 0);
  };

  /** "Esserbroekweg 12" in the street: the number goes to its own field (lib/checkout/postcode, splitStreet) */
  const moveNumber = (pre: Prefix) => {
    const f = formRef.current;
    const moved = splitStreet(f[`${pre}straat`], f[`${pre}huisnr`], f[`${pre}toev`]);
    if (!moved) return;
    setForm(v => ({ ...v, [`${pre}straat`]: moved.straat, [`${pre}huisnr`]: moved.huisnr, [`${pre}toev`]: moved.toev }));
    setErrors(e => ({ ...e, [`${pre}huisnr`]: undefined }));
  };

  /** the mockup has no address service: only the sample postcode fills street and town (content: sampleAddress) */
  const lookUp = (pre: Prefix) => {
    const f = formRef.current;
    const at = document.activeElement?.id;
    // never write into a field the customer is typing in
    if (at === `${pre}straat` || at === `${pre}plaats`) return;
    if (compactPostcode(f[`${pre}postcode`]).toUpperCase() !== sampleAddress.postcode) return;
    if (!f[`${pre}huisnr`].trim() || f[`${pre}straat`] || f[`${pre}plaats`]) return;
    filled.current[pre] = true;
    setForm(v => ({ ...v, [`${pre}straat`]: sampleAddress.straat, [`${pre}plaats`]: sampleAddress.plaats }));
    setErrors(e => ({ ...e, [`${pre}straat`]: undefined, [`${pre}plaats`]: undefined }));
  };

  const leave = (key: TextKey) => {
    const pre: Prefix = key.startsWith('f-') ? 'f-' : '';
    const part = key.slice(pre.length);
    let value = form[key];
    if (part in FORMAT) {
      value = FORMAT[part](value);
      if (value !== form[key]) setForm(f => ({ ...f, [key]: value }));
    }
    if (part === 'huisnr') {
      const split = splitHouseNumber(value, form[`${pre}toev`]);
      if (split.huisnr !== value) {
        value = split.huisnr;
        setForm(f => ({ ...f, [`${pre}huisnr`]: split.huisnr, [`${pre}toev`]: split.toev }));
      }
    }
    if (ADDRESS_PARTS.includes(part)) {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        // also after another field: a browser that fills in the whole address never leaves the street itself
        if (document.activeElement?.id !== `${pre}straat`) moveNumber(pre);
        if (part === 'postcode' || part === 'huisnr') lookUp(pre);
      }, 0);
    }
    if (isFieldKey(key) && (value.trim() || errors[key])) {
      const code = mark(key, value);
      setSaid(code ? message({ key, code }) : '');
    }
  };

  const field: Field = key => ({
    id: key,
    name: key,
    value: form[key],
    error: isFieldKey(key) && errors[key] ? errorText[key][errors[key]] : undefined,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => type(key, e.target.value, e.target),
    onBlur: () => leave(key),
  });

  const chooseWay = (way: Way) => {
    const drop = way !== 'afhalen' && isSaturday(form.day);
    setForm({ ...form, way, day: drop ? '' : form.day });
    if (way === 'afhalen') setDayDropped(false);
    else if (drop) {
      setDayDropped(true);
      dropSeen.current = false;
    }
    setErrors(e => ({ ...e, way: undefined }));
    setSaid('');
  };

  const change = (part: Partial<CheckoutForm>) => {
    setForm(f => ({ ...f, ...part }));
    setSaid('');
  };

  /** is this step right? If not, its first wrong field gets the focus */
  const checkStep = (n: number) => {
    const tidy = tidyForm(formRef.current);
    const problems = stepProblems(tidy, n);
    flushSync(() => {
      setForm(tidy);
      setErrors(e => {
        const out: Errors = {};
        for (const [k, code] of Object.entries(e) as [FieldKey | 'way', ProblemCode][]) if (stepOfKey(k) !== n) out[k] = code;
        for (const p of problems) out[p.key] = p.code;
        return out;
      });
      setSaid('');
    });
    if (problems.length) focusProblem(problems[0]);
    return !problems.length;
  };

  const steps = useSteps(form, ordering, checkStep);

  /** "Verder"; after "Wijzig" on the overview "Terug" too: both keep what was changed and lead back to the overview */
  const next = () => {
    if (!checkStep(steps.cur)) return;
    const calendarFirst = steps.cur === 1 && dayDropped && !dropSeen.current;
    if (steps.cur === 1) dropSeen.current = true;
    steps.forward(calendarFirst);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sent) return;
    // the phone's earlier steps: a submit is "Verder"
    if (isPhoneFlow() && steps.cur < STEPS) {
      next();
      return;
    }
    const tidy = tidyForm(form);
    const problems = orderProblems(tidy);
    if (problems.length) {
      const first = problems[0];
      // drawn first, so the focused field is already described by its error
      flushSync(() => {
        setForm(tidy);
        setErrors(Object.fromEntries(problems.map(p => [p.key, p.code])));
        setRefused(true);
        setSaid(sendText(problems));
      });
      const step = stepOfKey(first.key);
      if (isPhoneFlow() && step !== steps.cur) steps.show(step, false, tidy);
      focusProblem(first);
      return;
    }
    const order = buildOrder(tidy, lines, delivery.price, orderNumber());
    writeTab(ORDER_KEY, JSON.stringify(order));
    writeTab(FORM_KEY, null);
    setSent({ ...data });
    cart.clear();
    router.push(routes.bedankt);
  };

  /** Enter in a field never places the order (QA, 2 Dec); on the phone it is "Verder" */
  const keys = (e: KeyboardEvent<HTMLFormElement>) => {
    const t = e.target as HTMLElement;
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || t.tagName !== 'INPUT') return;
    e.preventDefault();
    if (isPhoneFlow() && steps.cur < STEPS) next();
  };

  const step = (n: number, title: string, body: ReactNode) => (
    <section className={s.step} data-step={n} data-open={steps.cur === n || undefined} aria-labelledby={stepHeading[n - 1]}>
      <h2 id={stepHeading[n - 1]} tabIndex={-1} className="t-subhead">
        {title}
      </h2>
      <div className={s.stepBody}>
        {body}
        {n < STEPS ? (
          <div className={s.further}>
            <Button className={s.furtherButton} onClick={next}>
              {wizard.next}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );

  return (
    <div className={[s.page, ordering ? s.ordering : ''].join(' ')}>
      <Head title={ordering ? head.title : head.emptyTitle} crumb say={ordering ? undefined : head.emptyText} />
      {ordering ? (
        <>
          <section id="bs-flow" className={s.flow} aria-label={head.flowLabel}>
            <div className={['frame', s.columns].join(' ')}>
              <Summary data={data} className={[s.summary, steps.cur === STEPS ? s.summaryLast : ''].join(' ')} />
              <form className={s.form} noValidate onSubmit={submit} onKeyDown={keys}>
                <div className={s.wizard}>
                  <button type="button" className={[s.back, steps.cur === 1 && !steps.editing ? s.hidden : ''].join(' ')} onClick={steps.editing ? next : steps.previous}>
                    <ChevronRightIcon size={16} />
                    {wizard.back}
                  </button>
                  <div className={s.dots} aria-hidden="true">
                    {Array.from({ length: STEPS }, (_, i) => (
                      <i key={i} className={i + 1 < steps.cur ? s.dotDone : i + 1 === steps.cur ? s.dotNow : undefined} />
                    ))}
                  </div>
                  <p className="sr-only" aria-live="polite">
                    {wizard.step(steps.cur, STEPS)}
                  </p>
                </div>
                {step(
                  1,
                  cart.onlySubstrate ? wayCopy.titleSubstrate : wayCopy.title,
                  <WayStep
                    way={form.way}
                    onWay={chooseWay}
                    substrateOnly={cart.onlySubstrate}
                    postcode={form.postcode}
                    error={errors.way ? wayCopy.error : undefined}
                    field={field}
                  />,
                )}
                {step(
                  2,
                  calendar.title,
                  <DayPicker
                    today={today}
                    value={form.day}
                    pickup={form.way === 'afhalen'}
                    saturdayDropped={dayDropped}
                    onPick={day => {
                      change({ day });
                      if (day) setDayDropped(false);
                    }}
                  />,
                )}
                {step(3, details.title, <DetailsStep form={form} field={field} onTick={(key, on) => change({ [key]: on })} />)}
                {step(4, payment.title, <PaymentStep pay={form.pay} onPay={pay => change({ pay })} substrateOnly={cart.onlySubstrate} />)}
                {step(5, overview.title, <OverviewStep form={form} data={data} onEdit={steps.edit} sendError={sendText(open)} />)}
                <p className="sr-only" aria-live="polite">
                  {said}
                </p>
              </form>
            </div>
          </section>
          <NextSteps way={form.way} chosenDay={!!form.day} onlySubstrate={cart.onlySubstrate} />
        </>
      ) : null}
    </div>
  );
}
