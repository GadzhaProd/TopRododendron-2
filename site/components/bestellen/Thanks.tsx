'use client';
// The confirmation (/bestellen/bedankt): the order's snapshot from this tab as the receipt, the number and the next step,
// the grower's line. Without a snapshot: "Er is geen bestelling gevonden." Nothing was sent and nothing was paid.
// Mockup: bestellen-bedankt.html (.bs-done, .bs-rc, .bs-done2).
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { after, head, thanks as copy } from '@/content/pages/bestellen';
import { parseOrder, type Order } from '@/lib/checkout/order';
import { ArrowRightIcon } from '../icons';
import { Head } from './Head';
import { ORDER_KEY, readTab, useHydrated } from './storage';
import { Summary } from './Summary';
import s from './Thanks.module.css';
import page from './Checkout.module.css';
import { dayWords } from './words';

export function Thanks() {
  if (!useHydrated()) return <div className={page.page} />;
  return <Confirmation />;
}

function Confirmation() {
  const [order] = useState(() => parseOrder(readTab(ORDER_KEY)));
  if (!order)
    return (
      <div className={[page.page, page.empty].join(' ')}>
        <Head title={head.noOrderTitle} say={head.noOrderText} />
      </div>
    );
  return <Receipt order={order} />;
}

function Receipt({ order }: { order: Order }) {
  const delivered = order.way === 'bezorgen';
  const { cards, question, guide, home } = copy;
  const b = order.business;
  const numbers = b ? [b.kvk ? cards.kvk(b.kvk) : '', b.btw ? cards.btw(b.btw) : ''].filter(Boolean).join(' · ') : '';
  const method = cards.method(order.pay);
  return (
    <div className={page.page}>
      <Head title={head.doneTitle} />
      <section id="bs-flow" className={s.flow} aria-label={head.flowLabel}>
        <div className={['frame', s.columns].join(' ')}>
          <div className={s.done} role="status">
            <p className="t-lead">
              {copy.number(order.nr)}
              <b>{order.email}</b>.
            </p>
            <p className="t-lead">{after.call}</p>
          </div>
          <Summary
            receipt
            className={s.receipt}
            data={{ ...order, business: !!b }}
          >
            <div className={s.cards}>
              <div>
                <h3>{delivered ? cards.deliveryTitle : cards.pickupTitle}</h3>
                <p className={s.strong}>{delivered ? order.name : cards.fieldAddress}</p>
                {order.to ? (
                  <>
                    <p>{order.to.street}</p>
                    <p>{order.to.city}</p>
                  </>
                ) : null}
                <p className={s.day}>{cards.day(dayWords(order.day))}</p>
              </div>
              <div>
                <h3>{cards.paymentTitle}</h3>
                {method ? <p className={s.strong}>{method}</p> : null}
                <p>{cards.paid(order.pay, order.total, order.nr, delivered)}</p>
              </div>
              {b ? (
                <div>
                  <h3>{cards.invoiceTitle}</h3>
                  <p className={s.strong}>{b.company}</p>
                  {numbers ? <p>{numbers}</p> : null}
                  <p>{b.invoice ? b.invoice.street : cards.sameAddress}</p>
                  {b.invoice ? <p>{b.invoice.city}</p> : null}
                </div>
              ) : null}
              {order.note ? (
                <div>
                  <h3>{cards.noteTitle}</h3>
                  <p className={s.noteText}>{order.note}</p>
                </div>
              ) : null}
            </div>
          </Summary>
          <div className={s.more}>
            <div className={s.question}>
              <Image src={question.portrait.src} alt={question.portrait.alt} width={56} height={56} sizes="56px" />
              <p className="t-lead">
                {question.before}
                <a className={s.nowrap} href={question.call.href}>
                  {question.call.text}
                </a>
                {question.or}
                <a href={question.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  {question.whatsapp.text}
                </a>
                {question.end}
              </p>
            </div>
            <Image
              className={s.signature}
              src={question.signature.src}
              alt={question.signature.alt}
              width={question.signature.width}
              height={question.signature.height}
              unoptimized
            />
            <p className={['t-lead', s.guide].join(' ')}>
              {guide.before}
              <Link href={guide.link.href}>{guide.link.text}</Link>
              {guide.end}
            </p>
            <Link className={s.home} href={home.href}>
              <span>{home.text}</span>
              <ArrowRightIcon />
            </Link>
            <p className={['t-small', s.mock].join(' ')}>{copy.mock}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
