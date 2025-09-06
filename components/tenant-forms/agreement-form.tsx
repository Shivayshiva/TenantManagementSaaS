import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/ui/form-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function AgreementForm() {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const handleCheckboxChange = (field: string, checked: boolean) => {
    setValue(field, checked);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border p-4 bg-muted/10">
        <h3 className="text-lg font-semibold mb-4">Terms and Agreements</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={watch("termsAccepted")}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("termsAccepted", !!checked)
                }
              />
              <Label htmlFor="terms" className="text-sm">
                I agree to the{" "}
                <a
                  href="/terms"
                  target="_blank"
                  className="text-primary hover:underline"
                >
                  Terms and Conditions
                </a>
              </Label>
            </div>
            {errors.termsAccepted && (
              <p className="text-sm text-destructive">
                {errors.termsAccepted.message?.toString()}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="privacy"
                checked={watch("privacyAccepted")}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("privacyAccepted", !!checked)
                }
              />
              <Label htmlFor="privacy" className="text-sm">
                I agree to the{" "}
                <a
                  href="/privacy"
                  target="_blank"
                  className="text-primary hover:underline"
                >
                  Privacy Policy
                </a>
              </Label>
            </div>
            {errors.privacyAccepted && (
              <p className="text-sm text-destructive">
                {errors.privacyAccepted.message?.toString()}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="marketing"
              checked={watch("marketingConsent")}
              onCheckedChange={(checked) =>
                handleCheckboxChange("marketingConsent", !!checked)
              }
            />
            <Label htmlFor="marketing" className="text-sm text-muted-foreground">
              I would like to receive updates about products, services, and
              promotional offers (Optional)
            </Label>
          </div>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        <p>
          By creating an account, you agree to our terms of service and privacy
          policy. Your personal data will be processed in accordance with our
          privacy policy.
        </p>
      </div>
    </div>
  );
}

AgreementForm.fields = ["termsAccepted", "privacyAccepted", "marketingConsent"];
