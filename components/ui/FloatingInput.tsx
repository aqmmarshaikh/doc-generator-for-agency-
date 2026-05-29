'use client';

import { useState } from 'react';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function FloatingInput({ label, error, className = '', id, ...props }: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = String(props.value ?? '').length > 0;

  return (
    <div className={`floating-field ${className}`}>
      <input
        id={id}
        className={`floating-input ${error ? 'error' : ''}`}
        placeholder=" "
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      <label htmlFor={id} className={`floating-label ${focused || hasValue ? 'raised' : ''}`}>
        {label}
      </label>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
