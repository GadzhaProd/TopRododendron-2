'use client';
// Step 5, "Overzicht.": on the phone the answers read back and the receipt; then when and how the customer pays, the
// terms and the one button. From 1024 px it reads as the end of the payment section (the card beside it is the receipt).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { calendar, overview as copy, payment, summary, thanks } from '@/content/pages/bestellen';
import { cartDrawer } from '@/lib/cart';
import type { CheckoutForm } from '@/lib/checkout/form';
import { addressOf, businessOf } from '@/lib/checkout/order';
import { cityText, euro, streetText } from '@/lib/format';
import { Button } from '../Button';
import { MailText } from '../MailText';
import { Lines, Terms, Totals } from './Receipt';
import type { SummaryData } from './Summary';
import s from './Steps.module.css';
import { dayWords } from './words';

export function OverviewStep({
  form,
  data,
  onEdit,
  sendError,
}: {
  form: CheckoutForm;
  data: SummaryData;
  onEdit: (step: number) => void;
  sendError: string;
}) {
  const delivered = form.way === 'bezorgen';
  const address = (pre: '' | 'f-') => {
    const { street, city } = addressOf(form, pre);
    return [streetText(street), cityText(city)];
  };
  const b = businessOf(form);
  const { kvk, btw } = thanks.cards;
  const edit = (step: number, label: string): ReactNode => (
    <button type="button" className={s.edit} aria-label={label} onClick={() => onEdit(step)}>
      {copy.edit}
    </button>
  );
  /** each part on its own line, so it can be checked at a glance; nothing for what was not filled in */
  const row = (term: string, parts: string[], step: number, label: string, mail?: string) => {
    const lines = parts.map(p => p.trim()).filter(Boolean);
    return lines.length ? (
      <div>
        <dt>{term}</dt>
        <dd>
          <span>
            {lines.map((line, i) => (
              <span key={i} className={s.line}>
                {line === mail?.trim() ? <MailText narrow>{line}</MailText> : line}
              </span>
            ))}
          </span>
          {edit(step, label)}
        </dd>
      </div>
    ) : null;
  };
  return (
    <div className={s.end}>
      <dl className={s.readback}>
        {row(delivered ? copy.rows.delivery : copy.rows.pickup, delivered ? address('') : [copy.fieldAddress], 1, copy.editWay)}
        {row(copy.rows.day, [form.day ? dayWords(form.day) : calendar.asSoon], 2, copy.editDay)}
        {row(copy.rows.details, [form.naam, form.email, form.tel], 3, copy.editDetails, form.email)}
        {b ? row(copy.rows.invoice, [b.company, b.kvk && kvk(b.kvk), b.btw && btw(b.btw), ...(b.invoice ? address('f-') : [])], 3, copy.editInvoice) : null}
        {row(copy.rows.note, [form.opmerking], 3, copy.editNote)}
      </dl>
      <div className={s.receipt}>
        <div className={s.receiptHead}>
          <span>{summary.youOrder}</span>
          <button type="button" className={s.edit} aria-haspopup="dialog" aria-controls="winkelwagen" onClick={e => cartDrawer.open(e.currentTarget)}>
            {summary.edit}
          </button>
        </div>
        <Lines lines={data.lines} fold />
        <Totals {...data} />
        <Terms plants={data.plants} bags={data.bags} business={data.business} batch />
      </div>
      <div className={s.payLine}>
        <p className={s.paid} aria-live="polite">
          {form.way ? payment.sentence(form.pay, euro(data.total), delivered) : ''}
        </p>
        <span className={s.phoneOnly}>{edit(4, copy.editPayment)}</span>
      </div>
      <p className={s.legal}>
        {copy.legal.before}
        <Link href={copy.legal.terms.href}>{copy.legal.terms.text}</Link>
        {copy.legal.middle}
        <Link href={copy.legal.privacy.href}>{copy.legal.privacy.text}</Link>
        {copy.legal.end}
      </p>
      <div className={s.send}>
        {/* a screen reader hears it once, at the press (Checkout, said) */}
        {sendError ? <p className={[s.error, s.sendError].join(' ')}>{sendError}</p> : null}
        <Button type="submit" className={s.submit}>
          {copy.send}
        </Button>
      </div>
      <p className={s.ask}>
        {copy.questions.before}
        <a href={copy.questions.call.href}>{copy.questions.call.text}</a>
        {copy.questions.end}
      </p>
    </div>
  );
}
