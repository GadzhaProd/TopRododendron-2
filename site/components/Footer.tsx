// The footer (DESIGN.md, Footer): design 4 "large name" of the mockup's tools/footer.py, the same on every page.
// Night ground, 28 px top radius (22 on the phone), contact, hours, menu, service, the ways of paying, and the logo's
// name wordmark across the full column at the foot from 861 px (the logo at the top below 861).
import Image from 'next/image';
import Link from 'next/link';
import { payment } from '@/content/shop';
import { addresses, email, footer as copy, instagram, logo, nursery, openingHours, phone } from '@/content/site';
import { CurrentLink } from './CurrentLink';
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from './icons';
import { MailText } from './MailText';
import { nbsp } from '@/lib/format';
import s from './Footer.module.css';

function SmartLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const ext = /^https?:/.test(href);
    return (
      <a href={href} className={className} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <CurrentLink href={href} className={className}>
      {children}
    </CurrentLink>
  );
}

export function Footer() {
  return (
    <footer className={[s.footer, 'on-dark'].join(' ')}>
      <h2 className="sr-only">{copy.srHeading}</h2>
      <div className={s.in}>
        <div className={s.head}>
          <Link className={s.home} href="/" aria-label="Top Rhododendrons, naar de homepage">
            <Image className={s.logo} src={logo.footer.src} alt="" width={logo.footer.width} height={logo.footer.height} unoptimized />
          </Link>
        </div>

        <div className={s.grid}>
          <div className={s.contact}>
            <h3>{copy.contactHeading}</h3>
            <ul className={s.calls}>
              <li>
                <a href={phone.call.href}>
                  <PhoneIcon size={22} strokeWidth={1.6} />
                  <span>
                    <i>{phone.call.label}</i>
                    <b>{nbsp(phone.call.display)}</b>
                  </span>
                </a>
              </li>
              <li>
                <a href={phone.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={22} strokeWidth={1.6} />
                  <span>
                    <i>{phone.whatsapp.label}</i>
                    <b>{nbsp(phone.whatsapp.display)}</b>
                  </span>
                </a>
              </li>
            </ul>
            <dl className={s.more}>
              <div>
                <dt>{copy.emailLabel}</dt>
                <dd>
                  <a href={email.href}>
                    <MailText>{email.display}</MailText>
                  </a>
                </dd>
              </div>
            </dl>
            <p className={s.ig}>
              <a href={instagram.href} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={18} />
                {instagram.display}
              </a>
            </p>
            <h3 className={s.second}>{copy.addressesHeading}</h3>
            <dl className={s.more}>
              {[addresses.field, addresses.office].map(a => (
                <div key={a.label}>
                  <dt>{a.label}</dt>
                  <dd>
                    <a href={a.href} target="_blank" rel="noopener noreferrer">
                      {a.display.replace(/(\d) /g, '$1\u00a0').replace(/ (\d)/, '\u00a0$1')}
                    </a>
                  </dd>
                </div>
              ))}
              <div>
                <dt>{copy.kvkLabel}</dt>
                <dd>{nursery.kvk}</dd>
              </div>
            </dl>
          </div>

          <div className={s.visit}>
            <h3>{openingHours.heading}</h3>
            <dl className={s.hours}>
              {openingHours.days.map(d => (
                <div key={d.day}>
                  <dt>{d.day}</dt>
                  <dd>{d.hours}</dd>
                </div>
              ))}
            </dl>
            <p className={s.free}>{openingHours.note}</p>
          </div>

          <nav className={s.menu} aria-label={copy.menuLabel}>
            <h3>{copy.menuHeading}</h3>
            <ul>
              {copy.menu.map(item => (
                <li key={item.label}>
                  <SmartLink href={item.href}>{item.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={s.menu} aria-label={copy.serviceLabel}>
            <h3>{copy.serviceHeading}</h3>
            <ul>
              {copy.service.map(item => (
                <li key={item.label}>
                  <SmartLink href={item.href}>{item.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={s.pay}>
            <h3>{copy.payHeading}</h3>
            <ul className={s.payList}>
              {payment.methods.map(m => (
                <li key={m.id}>
                  {'icon' in m && m.icon ? <Image src={m.icon.src} alt="" width={m.icon.width} height={m.icon.height} unoptimized /> : null}
                  <span>{m.label.replace(/ (\d) /, ' $1\u00a0')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.foot}>
          <Link className={s.home} href="/" aria-label="Top Rhododendrons, naar de homepage">
            <Image className={s.word} src={logo.wordmark.src} alt="" width={logo.wordmark.width} height={logo.wordmark.height} unoptimized />
          </Link>
        </div>
      </div>
    </footer>
  );
}
