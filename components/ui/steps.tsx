import { cn } from "@/lib/utils";

interface StepsProps {
  steps: string[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function Steps({ steps, currentStep, onStepClick }: StepsProps) {
  return (
    <div className="w-full py-4">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div
            key={step}
            className={cn(
              "flex flex-col items-center space-y-2 relative",
              index < steps.length - 1 &&
                "after:content-[''] after:absolute after:top-[15px] after:left-[50%] after:w-full after:h-[2px] after:bg-border"
            )}
          >
            <button
              onClick={() => onStepClick?.(index)}
              disabled={index > currentStep}
              className={cn(
                "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 bg-background",
                index <= currentStep
                  ? "border-primary text-primary"
                  : "border-border text-muted-foreground",
                onStepClick && index < currentStep && "cursor-pointer hover:bg-muted"
              )}
            >
              {index + 1}
            </button>
            <span
              className={cn(
                "text-xs font-medium",
                index <= currentStep
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
