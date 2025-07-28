import { useState, useCallback } from "react";
import { useMarketingPlan } from "./use-marketing-plan";

export function useSteps() {
  const { marketingPlan, updateStep } = useMarketingPlan();
  const [currentStep, setCurrentStep] = useState(marketingPlan?.currentStep || 1);

  // Update current step in both state and backend
  const goToStep = useCallback(async (step: number) => {
    setCurrentStep(step);
    await updateStep(step);
  }, [updateStep]);

  // Go to next step
  const nextStep = useCallback(async () => {
    if (currentStep < 2) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      await updateStep(newStep);
    }
  }, [currentStep, updateStep]);

  // Go to previous step
  const prevStep = useCallback(async () => {
    if (currentStep > 1) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      await updateStep(newStep);
    }
  }, [currentStep, updateStep]);

  // Initialize step from plan when plan data loads
  if (marketingPlan && marketingPlan.currentStep && marketingPlan.currentStep !== currentStep) {
    setCurrentStep(marketingPlan.currentStep);
  }

  return {
    currentStep,
    goToStep,
    nextStep,
    prevStep,
    isFirstStep: currentStep === 1,
    isLastStep: currentStep === 2,
  };
}
