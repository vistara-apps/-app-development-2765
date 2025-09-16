import React from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

const Select = React.forwardRef(({
  className,
  children,
  ...props
}, ref) => {
  return (
    <div className="relative">
      <select
        className={clsx(
          'flex h-10 w-full appearance-none rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
    </div>
  );
});

Select.displayName = 'Select';

export default Select;