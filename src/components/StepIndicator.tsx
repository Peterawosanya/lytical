import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  steps: { title: string }[];
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, steps }) => {
  return (
    <div className="flex items-center mb-6 md:mb-8 overflow-x-auto pb-2">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="flex items-center flex-shrink-0">
            <div
              className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-medium transition-all duration-200 ${
                index < currentStep
                  ? 'bg-blue-500 text-white'
                  : index === currentStep
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
            >
              {index < currentStep ? (
                <Check className="w-3 h-3 md:w-4 md:h-4" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <span
              className={`ml-2 md:ml-3 text-xs md:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                index <= currentStep ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 h-px bg-gray-300 mx-2 md:mx-4 min-w-[20px]" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;