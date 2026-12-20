// A plant card (DESIGN.md, Cards · Variety card): the photo on Photo Ground, the name, the bloom time, "vanaf", the
// price in the figure step and the size line. The whole card is one link. No card edge: it stands on the page or on a
// field behind the grid. PlantCard takes any product (the substrate tile); VarietyCard fills it from content/.
import Image from 'next/image';
import Link from 'next/link';
import { routes } from '@/content/site';
import { cardCopy, fromPrice, sizesOf, type Photo, type Variety } from '@/content/varieties';
import { euro, sizeText } from '@/lib/format';
import s from './VarietyCard.module.css';

type CardProps = {
  href: string;
  photo: Photo;
  /** object-position of the photo */
  focus?: string;
  title: string;
  /** the line under the name; hidden on the phone */
  line?: string;
  priceLead: string;
  price: string;
  note?: string;
  /** next/image sizes of the photo, as wide as the card is in its grid */
  imageSizes: string;
  headingAs?: 'h2' | 'h3';
  className?: string;
};

export function PlantCard({ href, photo, focus, title, line, priceLead, price, note, imageSizes, headingAs: Heading = 'h3', className }: CardProps) {
  return (
    <article className={[s.card, className ?? ''].join(' ')}>
      {/* no aria-label: the link is named by what it shows (WCAG 2.5.3) */}
      <Link className={s.link} href={href}>
        <div className={s.photo}>
          <Image src={photo.src} alt={photo.alt} fill sizes={imageSizes} style={focus ? { objectPosition: focus } : undefined} />
        </div>
        <Heading className={s.name} data-card-name>
          {title}
        </Heading>
        {line ? <p className={s.line}>{line}</p> : null}
        <p className={s.price}>
          <span>{priceLead}</span>
          <b>{price}</b>
          {note ? <span className={s.note}>{note}</span> : null}
        </p>
      </Link>
    </article>
  );
}

export function VarietyCard({
  variety,
  imageSizes,
  headingAs,
  className,
  short,
}: {
  variety: Variety;
  imageSizes: string;
  headingAs?: 'h2' | 'h3';
  className?: string;
  /** photo, name and "vanaf" only */
  short?: boolean;
}) {
  const from = fromPrice(variety);
  const size = sizesOf(variety).find(x => x.price === from)!.label;
  return (
    <PlantCard
      href={routes.variety(variety.slug)}
      photo={variety.photos.bush}
      focus={variety.focus}
      title={variety.name}
      line={short ? undefined : cardCopy.bloom(variety.bloom)}
      priceLead={cardCopy.from}
      price={euro(from)}
      note={short ? undefined : cardCopy.sizeNote(sizeText(size))}
      imageSizes={imageSizes}
      headingAs={headingAs}
      className={className}
    />
  );
}
