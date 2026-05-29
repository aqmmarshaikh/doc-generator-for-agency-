'use client';

import { useState } from 'react';

interface Option {
  value: string;
  label: string;
}

interface FloatingSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  error?: string;
}

export default function FloatingSelect({ label, options, error, className = '', id, ...props }: FloatingSelectProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = String(props.value ?? '').length > 0;

  return (
    <div className={`floating-field ${className}`}>
      <select
        id={id}
        className={`floating-input floating-select ${error ? 'error' : ''}`}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={`floating-label ${focused || hasValue ? 'raised' : ''}`}>
        {label}
      </label>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
