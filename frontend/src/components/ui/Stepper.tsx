import {CheckIcon} from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

export default function Stepper({steps, currentStep}: StepperProps) {
  return (
    <div className="w-full">
      <div className="w-full flex items-center justify-center">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                  transition-colors
                  ${
                    currentStep > step.number
                      ? "bg-sky-500 text-white"
                      : currentStep === step.number
                        ? "bg-sky-500 text-white"
                        : "bg-sky-100 text-sky-400"
                  }
                `}
              >
                {currentStep > step.number ? (
                  <CheckIcon className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <div className="mt-3 text-center">
                <p
                  className={`text-sm font-medium ${currentStep >= step.number ? "text-gray-900" : "text-gray-500"}`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`
                  w-16 flex-1 h-0.5 mx-4 rounded transition-colors
                  ${currentStep > step.number ? "bg-sky-500" : "bg-sky-100"}
                `}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
