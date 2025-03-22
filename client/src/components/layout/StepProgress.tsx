type StepProgressProps = {
  currentStep: number;
  onStepClick?: (step: number) => void;
};

export default function StepProgress({ currentStep, onStepClick }: StepProgressProps) {
  const steps = [
    { number: 1, name: "Planejamento" },
    { number: 2, name: "Construção" },
    { number: 3, name: "Implantação" },
    { number: 4, name: "Avaliação" },
  ];

  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold text-neutral-800">Estratégia de Marketing Digital</h1>
          <p className="text-neutral-500">Desenvolva seu plano completo em 4 etapas</p>
        </div>
        <div className="relative">
          {/* Step Progress Bar */}
          <div className="overflow-hidden h-2 mb-6 text-xs flex rounded bg-neutral-100">
            <div 
              className="bg-primary transition-all duration-300 ease-in-out" 
              style={{ width: `${currentStep * 25}%` }}
            />
          </div>
          <div className="flex justify-between">
            {steps.map((step) => {
              let stepStatus = "future";
              if (step.number === currentStep) {
                stepStatus = "current";
              } else if (step.number < currentStep) {
                stepStatus = "completed";
              }

              return (
                <div 
                  key={step.number}
                  onClick={() => {
                    // Only allow clicking on steps we've already reached
                    if (step.number <= currentStep && onStepClick) {
                      onStepClick(step.number);
                    }
                  }}
                  className={`flex flex-col items-center relative z-10 ${step.number <= currentStep ? 'cursor-pointer' : ''}`}
                >
                  <div 
                    className={`rounded-full h-10 w-10 flex items-center justify-center font-semibold
                      ${stepStatus === "current" ? "bg-primary text-white" : 
                      stepStatus === "completed" ? "bg-accent text-white" : 
                      "bg-neutral-200 text-neutral-600"}`}
                  >
                    {step.number}
                  </div>
                  <p 
                    className={`mt-2 text-xs sm:text-sm font-medium
                      ${stepStatus === "current" ? "text-primary" : 
                      stepStatus === "completed" ? "text-accent" : 
                      "text-neutral-500"}`}
                  >
                    {step.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
