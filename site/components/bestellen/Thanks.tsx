'use client';
// The confirmation (/bestellen/bedankt): the order's snapshot from this tab as the receipt, the number and the next step,
// the grower's line. Without a snapshot: "Er is geen bestelling gevonden." Nothing was sent and nothing was paid.
// Mockup: bestellen-bedankt.html (.bs-done, .bs-rc, .bs-done2).
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { after, head, thanks as copy, way } from '@/content/pages/bestellen';
import { parseOrder, type Order } from '@/lib/checkout/order';
import { cityText, euro, nbsp, streetText } from '@/lib/format';
import { ArrowRightIcon } from '../icons';
import { MailText } from '../MailText';
import { Head } from './Head';
import { Hours, RouteLink } from './Pickup';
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
      <div className={page.page}>
        <Head title={head.noOrderTitle} say={head.noOrderText} />
      </div>
    );
  return <Receipt order={order} />;
}

function Receipt({ order }: { order: Order }) {
  const delivered = order.way === 'bezorgen';
  const { cards, question, guide, home } = copy;
  const b = order.business;
  const method = cards.method(order.pay);
  // never broken over two lines; not a different hyphen, so it can be copied into a transfer
  const nr = <b className={s.nr}>{order.nr}</b>;
  return (
    <div className={page.page}>
      <Head title={head.doneTitle} />
      <section id="bs-flow" className={s.flow} aria-label={head.flowLabel}>
        <div className={['frame', s.columns].join(' ')}>
          <div className={s.done} role="status">
            <p className="t-lead">
              {copy.number.before}
              {nr}
              {copy.number.after}
              <span className={s.email}>
                <MailText>{order.email}</MailText>
              </span>.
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
                    <p>{streetText(order.to.street)}</p>
                    <p>{cityText(order.to.city)}</p>
                  </>
                ) : (
                  <RouteLink />
                )}
                <p className={s.day}>{cards.day(nbsp(dayWords(order.day)))}</p>
                {order.to ? null : (
                  <>
                    <p className={s.hours}>{way.pickup.hoursLabel}</p>
                    <p>
                      <Hours />
                    </p>
                  </>
                )}
              </div>
              <div>
                <h3>{cards.paymentTitle}</h3>
                {method ? <p className={s.strong}>{method}</p> : null}
                {order.pay === 'transfer' ? (
                  <p>
                    {cards.transfer.before(euro(order.total))}
                    {nr}
                    {cards.transfer.after}
                  </p>
                ) : (
                  <p>{cards.paid(order.pay, delivered)}</p>
                )}
              </div>
              {b ? (
                <div>
                  <h3>{cards.invoiceTitle}</h3>
                  <p className={s.strong}>{b.company}</p>
                  {b.kvk ? <p>{cards.kvk(b.kvk)}</p> : null}
                  {b.btw ? <p>{cards.btw(b.btw)}</p> : null}
                  <p>{b.invoice ? streetText(b.invoice.street) : cards.sameAddress}</p>
                  {b.invoice ? <p>{cityText(b.invoice.city)}</p> : null}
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
              {order.plants ? guide.before : guide.beforeSubstrate}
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
