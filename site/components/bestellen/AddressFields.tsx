// Postcode, house number, addition; then street and town. The live shop fills the last two from the postcode.
import { details } from '@/content/pages/bestellen';
import type { Prefix } from '@/lib/checkout/form';
import { TextField } from '../Field';
import type { Field } from './fields';
import s from './Steps.module.css';

export function AddressFields({ prefix, field }: { prefix: Prefix; field: Field }) {
  const { labels } = details;
  // the invoice address is an address of its own: the browser does not fill it in together with the other one. There is
  // no token for a house number; what a browser puts in the street is split when it arrives (Checkout, moveNumber).
  const auto = (token: string) => (prefix ? `billing ${token}` : token);
  return (
    <>
      <div className={[s.grid, s.postcodeRow].join(' ')}>
        <TextField {...field(`${prefix}postcode`)} label={labels.postcode} required autoComplete={auto('postal-code')} maxLength={8} autoCapitalize="characters" />
        <TextField {...field(`${prefix}huisnr`)} label={labels.huisnr} required maxLength={6} inputMode="numeric" />
        <TextField {...field(`${prefix}toev`)} label={labels.toev} optional={details.optional} maxLength={6} />
      </div>
      <div className={[s.grid, s.streetRow].join(' ')}>
        <TextField {...field(`${prefix}straat`)} label={labels.straat} required autoComplete={auto('address-line1')} />
        <TextField {...field(`${prefix}plaats`)} label={labels.plaats} required autoComplete={auto('address-level2')} />
      </div>
    </>
  );
}
