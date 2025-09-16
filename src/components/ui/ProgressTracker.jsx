import React from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';

const ProgressTracker = ({ steps, currentStep = 0, className }) => {
  return (
    <div className={clsx('flex items-center space-x-4', className)}>
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className="flex items-center space-x-2">
            <div
              className={clsx(
                'flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors',
                index < currentStep
                  ? 'bg-accent border-accent text-white'
                  : index === currentStep
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-300 bg-surface text-text-secondary'
              )}
            >
              {index < currentStep ? (
                <Check className="h-4 w-4" />
              ) : (
                index + 1
              )}
            </div>
            <span
              className={clsx(
                'text-sm font-medium transition-colors',
                index <= currentStep ? 'text-text-primary' : 'text-text-secondary'
              )}
            >
              {step}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={clsx(
                'ml-4 h-0.5 w-8 transition-colors',
                index < currentStep ? 'bg-accent' : 'bg-gray-300'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressTracker;