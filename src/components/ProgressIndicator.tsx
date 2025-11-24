import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepNames: string[];
}

export function ProgressIndicator({ currentStep, totalSteps, stepNames }: ProgressIndicatorProps) {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {stepNames.slice(1).map((name, index) => {
            const stepNumber = index + 1;
            const isComplete = currentStep > stepNumber;
            const isCurrent = currentStep === stepNumber;
            
            return (
              <div key={name} className="flex items-center flex-1">
                <div className="flex items-center">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-all
                      ${isComplete ? 'bg-indigo-600 text-white' : ''}
                      ${isCurrent ? 'bg-indigo-100 text-indigo-600 ring-2 ring-indigo-600' : ''}
                      ${!isComplete && !isCurrent ? 'bg-gray-200 text-gray-500' : ''}
                    `}
                  >
                    {isComplete ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{stepNumber}</span>
                    )}
                  </div>
                  <span
                    className={`
                      ml-2 transition-colors hidden sm:inline
                      ${isCurrent ? 'text-indigo-600' : ''}
                      ${isComplete ? 'text-gray-900' : ''}
                      ${!isComplete && !isCurrent ? 'text-gray-500' : ''}
                    `}
                  >
                    {name}
                  </span>
                </div>
                {index < stepNames.length - 2 && (
                  <div
                    className={`
                      flex-1 h-0.5 mx-4 transition-colors
                      ${isComplete ? 'bg-indigo-600' : 'bg-gray-200'}
                    `}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
