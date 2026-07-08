import * as React from 'react';

export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  /** Optional trailing label; renders the control inside a <label>. */
  label?: string;
  id?: string;
  style?: React.CSSProperties;
}

/** On/off toggle for sweep alert channels. */
export function Switch(props: SwitchProps): JSX.Element;
