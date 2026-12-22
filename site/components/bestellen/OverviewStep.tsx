'use client';
// Step 5, "Overzicht.": on the phone the answers read back and the receipt; then when and how the customer pays, the
// terms and the one button. From 1024 px it reads as the end of the payment section (the card beside it is the receipt).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { calendar, overview as copy, payment, summary } from '@/content/pages/bestellen';
import { cartDrawer } from '@/lib/cart';
import type { CheckoutForm } from '@/lib/checkout/form';
import { euro } from '@/lib/format';
import { Button } from '../Button';
import { Lines, Terms, Totals } from './Receipt';
import type { SummaryData } from './Summary';
import s from './Steps.module.css';
import { dayWords } from './words';

export function OverviewStep({
  form,
  data,
  onEdit,
  sendError,
  busy,
}: {
  form: CheckoutForm;
  data: SummaryData;
  onEdit: (step: number) => void;
  sendError: string;
  busy: boolean;
}) {
  const delivered = form.way === 'bezorgen';
  const join = (parts: string[], sep = ' ') => parts.map(p => p.trim()).filter(Boolean).join(sep);
  const address = `${join([form.straat, form.huisnr, form.toev])}, ${join([form.postcode, form.plaats])}`;
  const edit = (step: number, label: string): ReactNode => (
    <button type="button" className={s.edit} aria-label={label} onClick={() => onEdit(step)}>
      {copy.edit}
    </button>
  );
  const row = (term: string, value: string, step: number, label: string) => (
    <div>
      <dt>{term}</dt>
      <dd>
        <span>{value}</span>
        {edit(step, label)}
      </dd>
    </div>
  );
  return (
    <div className={s.end}>
      <dl className={s.readback}>
        {row(delivered ? copy.rows.delivery : copy.rows.pickup, delivered ? address : copy.fieldAddress, 1, copy.editWay)}
        {row(copy.rows.day, form.day ? dayWords(form.day) : calendar.asSoon, 2, copy.editDay)}
        {row(copy.rows.details, join([form.zakelijk ? form.bedrijf : '', form.naam, form.email, form.tel], ' · '), 3, copy.editDetails)}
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
        <Button type="submit" className={s.submit} disabled={busy}>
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
