import * as React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tenantFormSchema } from "@/lib/validations/tenant";
import type { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EnhancedButton } from "@/components/ui/enhanced-button";
import { Plus } from "lucide-react";
import { Steps } from "@/components/ui/steps";
import { BasicDetailsForm } from "./tenant-forms/basic-details-form";
import { BusinessDetailsForm } from "./tenant-forms/business-details-form";
import { AddressLocationForm } from "./tenant-forms/address-location-form";
import { SubscriptionBillingForm } from "./tenant-forms/subscription-billing-form";
import { AdvancedSettingsForm } from "./tenant-forms/advanced-settings-form";
import { AgreementForm } from "./tenant-forms/agreement-form";
import { toast } from "@/components/ui/use-toast";

type TenantFormData = z.infer<typeof tenantFormSchema>;

interface CreateTenantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  { title: "Basic Details", component: BasicDetailsForm },
  { title: "Business Details", component: BusinessDetailsForm },
  { title: "Address & Location", component: AddressLocationForm },
  { title: "Subscription & Billing", component: SubscriptionBillingForm },
  { title: "Advanced Settings", component: AdvancedSettingsForm },
  { title: "Agreement", component: AgreementForm },

];

export function CreateTenantDialog({ open, onOpenChange }: CreateTenantDialogProps) {
  const [currentStep, setCurrentStep] = React.useState(0);
  const methods = useForm<TenantFormData>({
    resolver: zodResolver(tenantFormSchema),
    mode: "onChange",
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors, isValid },
    trigger,
    reset,
  } = methods;

  const onSubmit = async (data: TenantFormData) => {
    try {
      // Handle tenant creation logic here
      console.log("Form submitted:", data);
      
      // Show success message
      toast({
        title: "Tenant created successfully",
        description: "Your new tenant has been set up and is ready to use.",
      });
      
      // Reset form and close dialog
      reset();
      setCurrentStep(0);
      onOpenChange(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error creating tenant",
        description: "There was a problem creating your tenant. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleNext = async () => {
    const fields = steps[currentStep].component.fields;
    
    // For the last step (Agreement), we don't need to validate previous steps
    if (currentStep === steps.length - 1) {
      return;
    }
    
    // Validate each field individually
    let isStepValid = true;
    for (const field of fields) {
      const fieldValid = await trigger(field as keyof TenantFormData);
      if (!fieldValid) {
        isStepValid = false;
        break;
      }
    }

    if (isStepValid) {
      setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
    } else {
      // Log validation errors for debugging
      console.log("Validation failed for step:", currentStep, "Fields:", fields, "Errors:", errors);
      // Show user-friendly error message
      toast({
        title: "Please complete required fields",
        description: "Please fill in all required fields before proceeding to the next step.",
        variant: "destructive",
      });
    }
  };

  const handleBack = () => {
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  const CurrentStepComponent = steps[currentStep].component;

  React.useEffect(() => {
    if (!open) {
      // Reset form when dialog is closed
      reset();
      setCurrentStep(0);
    }
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Tenant</DialogTitle>
        </DialogHeader>

        <Steps
          steps={steps.map((step) => step.title)}
          currentStep={currentStep}
          onStepClick={(step) => {
            // Only allow going back to previous steps
            if (step <= currentStep) {
              setCurrentStep(step);
            }
          }}
        />

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <CurrentStepComponent />

            <DialogFooter className="flex justify-between pt-4 border-t">
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                >
                  Back
                </Button>
                {currentStep === steps.length - 1 ? (
                  <EnhancedButton 
                    type="submit" 
                    loading={isSubmitting}
                    loadingText="Creating..."
                    disabled={!isValid}
                    icon={<Plus />}
                    iconPosition="left"
                  >
                    Create Tenant
                  </EnhancedButton>
                ) : (
                  <Button 
                    type="button" 
                    variant="default"
                    onClick={handleNext}
                  >
                    Next
                  </Button>
                )}
              </div>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
