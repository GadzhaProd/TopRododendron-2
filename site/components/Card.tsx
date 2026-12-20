// Cards (DESIGN.md, Cards; the Cushion rule: cards never lift, they hold their place with a hairline).
//   field  the "Veld" wash of the field photo (Waarom wij facts, the guarantee card)
//   mist   Sage Mist with the hairline (checkout steps, forms)
//   paper  Paper with the hairline
//   sheet  the legal document: Paper, 10 px radius, the Sheet shadow
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import s from './Card.module.css';

type Props = HTMLAttributes<HTMLElement> & { tone?: 'field' | 'mist' | 'paper' | 'sheet'; as?: ElementType; children: ReactNode };

export function Card({ tone = 'field', as: Tag = 'div', className, children, ...rest }: Props) {
  return (
    <Tag className={[s.card, s[tone], className ?? ''].join(' ')} {...rest}>
      {children}
    </Tag>
  );
}
