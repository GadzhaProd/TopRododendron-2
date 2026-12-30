'use client';
// Step 3, "Uw gegevens.": name, e-mail, telephone; "Ik bestel zakelijk" with the company's fields; a note behind a quiet
// link. Mockup: S1 and S4 of tools/build_bestellen_a.py.
import Link from 'next/link';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { details as copy } from '@/content/pages/bestellen';
import { asksInvoiceAddress, type CheckoutForm } from '@/lib/checkout/form';
import { TextArea, TextField } from '../Field';
import { AddressFields } from './AddressFields';
import type { Field } from './fields';
import { Tick } from './Tick';
import s from './Steps.module.css';

export function DetailsStep({
  form,
  field,
  onTick,
}: {
  form: CheckoutForm;
  field: Field;
  onTick: (key: 'zakelijk' | 'factuuradres', on: boolean) => void;
}) {
  const { labels } = copy;
  // open when it already has text (kept for the tab)
  const [noteOpen, setNoteOpen] = useState(() => !!form.opmerking.trim());
  const delivered = form.way === 'bezorgen';
  return (
    <>
      <div className={s.grid}>
        <TextField {...field('naam')} label={labels.naam} className={s.wide} required autoComplete="name" />
        <TextField {...field('email')} label={labels.email} type="email" required autoComplete="email" />
        <TextField {...field('tel')} label={labels.tel} type="tel" required autoComplete="tel" hint={copy.telHint} keepHint />
      </div>
      <Tick name="zakelijk" label={copy.business} checked={form.zakelijk} onChange={on => onTick('zakelijk', on)} />
      {form.zakelijk ? (
        <div>
          <p className={s.businessHint}>{copy.businessHint}</p>
          <div className={s.grid}>
            <TextField {...field('bedrijf')} label={labels.bedrijf} className={s.wide} required autoComplete="organization" />
            {/* longer than the numbers themselves: a pasted one may have spaces and dots, they go on leaving the field */}
            <TextField {...field('kvk')} label={labels.kvk} optional={copy.optional} inputMode="numeric" maxLength={20} />
            <TextField {...field('btw')} label={labels.btw} optional={copy.optional} maxLength={24} />
          </div>
          {delivered ? (
            <Tick name="factuuradres" label={copy.otherInvoice} checked={form.factuuradres} onChange={on => onTick('factuuradres', on)} />
          ) : null}
          {/* for pick-up there is no delivery address, so a business order asks for the invoice address */}
          {asksInvoiceAddress(form) ? (
            <div className={s.invoice} role="group" aria-label={copy.invoiceTitle}>
              {delivered ? null : <h3 className={s.groupTitle}>{copy.invoiceTitle}</h3>}
              <AddressFields prefix="f-" field={field} />
            </div>
          ) : null}
          <p className={s.quote}>
            {copy.quote.before}
            <Link href={copy.quote.link.href}>{copy.quote.link.text}</Link>
            {copy.quote.end}
          </p>
        </div>
      ) : null}
      <div className={s.note}>
        {noteOpen ? (
          <TextArea {...field('opmerking')} label={labels.opmerking} optional={copy.optional} hint={copy.noteHint} keepHint rows={3} />
        ) : (
          <button
            type="button"
            className={s.addNote}
            aria-expanded="false"
            onClick={() => {
              flushSync(() => setNoteOpen(true));
              document.getElementById('opmerking')?.focus();
            }}
          >
            {copy.addNote}
          </button>
        )}
      </div>
    </>
  );
}
