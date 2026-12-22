// Where and when an order is picked up: the route to the field and the hours, the same in step 1 and on the confirmation.
import { way } from '@/content/pages/bestellen';
import { ArrowRightIcon } from '../icons';
import s from './Pickup.module.css';

const { route, hours } = way.pickup;

export function RouteLink() {
  return (
    <a className={s.route} href={route.href} target="_blank" rel="noopener noreferrer">
      <span>{route.text}</span>
      <ArrowRightIcon />
    </a>
  );
}

/** a day keeps its hours: the line only breaks between two of them */
export function Hours() {
  return hours.map((h, i) => (
    <span key={h}>
      {i ? ' ' : null}
      <span className="nowrap">{i < hours.length - 1 ? `${h},` : h}</span>
    </span>
  ));
}
