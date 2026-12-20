// What a step needs to draw one text field of the form.
import type { ChangeEvent } from 'react';
import type { TextKey } from '@/lib/checkout/form';

export type FieldProps = {
  id: string;
  name: string;
  value: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: () => void;
};
export type Field = (key: TextKey) => FieldProps;
