import React from 'react';
import { clsx } from 'clsx';

const Input = React.forwardRef(({
  variant = 'default',
  className,
  type = 'text',
  ...props
}, ref) => {
  const baseClasses = 'flex w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';
  
  const variants = {
    default: '',
    withIcon: 'pl-10',
  };
  
  return (
    <input
      type={type}
      className={clsx(baseClasses, variants[variant], className)}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = 'Input';

const Textarea = React.forwardRef(({
  className,
  ...props
}, ref) => {
  return (
    <textarea
      className={clsx(
        'flex min-h-[80px] w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm ring-offset-background placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Textarea.displayName = 'Textarea';

export { Input, Textarea };