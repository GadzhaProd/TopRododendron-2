// Step 4, "Betalen.": iDEAL by default, one card with hairlines between the methods; the chosen one says when and how
// the customer pays. Mockup: .bs-pay.bs-payc.
import Image from 'next/image';
import { payment as copy } from '@/content/pages/bestellen';
import type { PayMethod } from '@/lib/checkout/form';
import { OptionCard } from '../Choice';
import s from './Steps.module.css';

export function PaymentStep({ pay, onPay, substrateOnly }: { pay: PayMethod; onPay: (pay: PayMethod) => void; substrateOnly: boolean }) {
  return (
    <div className={s.payments} role="radiogroup" aria-labelledby="h-s3">
      {copy.methods.map(m => (
        <OptionCard
          key={m.id}
          name="pay"
          value={m.id}
          className={s.payment}
          checked={pay === m.id}
          onChange={() => onPay(m.id)}
          title={
            <>
              {m.label}
              {m.sub ? <small>{m.sub}</small> : null}
            </>
          }
          aside={m.icon ? <Image src={m.icon.src} alt="" width={m.icon.width} height={m.icon.height} unoptimized /> : undefined}
        >
          {pay === m.id ? (substrateOnly && m.lineSubstrate) || m.line : null}
        </OptionCard>
      ))}
    </div>
  );
}
