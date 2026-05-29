'use client';

import { useState } from 'react';

interface FloatingTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function FloatingTextarea({ label, error, className = '', id, ...props }: FloatingTextareaProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = String(props.value ?? '').length > 0;

  return (
    <div className={`floating-field ${className}`}>
      <textarea
        id={id}
        className={`floating-input floating-textarea ${error ? 'error' : ''}`}
        placeholder=" "
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={4}
        {...props}
      />
      <label htmlFor={id} className={`floating-label ${focused || hasValue ? 'raised' : ''}`}>
        {label}
      </label>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
