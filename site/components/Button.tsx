// The action buttons (DESIGN.md, Buttons): wine cushions in three sizes, the outlined secondary pill, and the contact
// pills that keep their icon. Text only on action buttons: no arrows (owner, 14 Dec).
import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import s from './Button.module.css';

export type ButtonVariant = 'primary' | 'hero' | 'compact' | 'outline';

type Common = {
  variant?: ButtonVariant;
  /** full width of its container */
  block?: boolean;
  /** an icon before the label (contact pills only: Bellen, WhatsApp) */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string; external?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export function buttonClass(variant: ButtonVariant = 'primary', block = false, extra?: string) {
  return [s.btn, s[variant], block ? s.block : '', extra ?? ''].filter(Boolean).join(' ');
}

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', block = false, icon, className, children } = props;
  const cls = buttonClass(variant, block, className);
  const inner = (
    <>
      {icon ? <span className={s.icon}>{icon}</span> : null}
      <span>{children}</span>
    </>
  );
  if (props.href !== undefined) {
    const { href, external, variant: _v, block: _b, icon: _i, className: _c, children: _ch, ...rest } = props as AsLink;
    void _v; void _b; void _i; void _c; void _ch;
    const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
    if (isExternal || /\.pdf$/.test(href)) {
      return (
        <a href={href} className={cls} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  const { variant: _v, block: _b, icon: _i, className: _c, children: _ch, type = 'button', ...rest } = props as AsButton;
  void _v; void _b; void _i; void _c; void _ch;
  return (
    <button type={type} className={cls} {...rest}>
      {inner}
    </button>
  );
}
