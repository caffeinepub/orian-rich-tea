import { Check } from 'lucide-react';

interface CheckoutStepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export default function CheckoutStepIndicator({ currentStep, steps }: CheckoutStepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => {
        const stepNum = i + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                isCompleted
                  ? 'bg-primary border-primary text-primary-foreground'
                  : isActive
                  ? 'bg-card border-primary text-primary'
                  : 'bg-card border-border text-muted-foreground'
              }`}>
                {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
              </div>
              <span className={`text-xs mt-1 font-medium hidden sm:block ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-12 sm:w-20 h-0.5 mx-1 mb-4 sm:mb-0 transition-colors ${
                stepNum < currentStep ? 'bg-primary' : 'bg-border'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
