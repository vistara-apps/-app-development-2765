import React from 'react';
import { clsx } from 'clsx';

const Button = React.forwardRef(({
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled,
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary',
    secondary: 'bg-surface text-text-primary border border-gray-300 hover:bg-gray-50 focus-visible:ring-primary',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white focus-visible:ring-primary',
    destructive: 'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500',
    ghost: 'text-text-primary hover:bg-gray-100 focus-visible:ring-primary',
  };
  
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-6 text-lg',
  };
  
  return (
    <button
      ref={ref}
      className={clsx(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;