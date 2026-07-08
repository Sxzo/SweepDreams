import * as React from 'react';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingAddon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
}

/** Labelled text input used across the email + ward flows. */
export function TextField(props: TextFieldProps): JSX.Element;
