import { useFormContext } from "react-hook-form";
import { InputField, SelectField, NumberInputField } from "@/components/form-inputs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const CURRENCIES = [
  { value: "USD", label: "US Dollar ($)" },
  { value: "EUR", label: "Euro (€)" },
  { value: "GBP", label: "British Pound (£)" },
  { value: "INR", label: "Indian Rupee (₹)" },
];

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "hi", label: "Hindi" },
];

const INTEGRATIONS = [
  { value: "pos", label: "Point of Sale (POS)" },
  { value: "whatsapp", label: "WhatsApp Business API" },
  { value: "crm", label: "Customer Relationship Management" },
  { value: "shopify", label: "Shopify" },
  { value: "accounting", label: "Accounting Software" },
];

export function AdvancedSettingsForm() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const selectedIntegrations = watch("integrations") || [];

  const handleIntegrationChange = (checked: boolean, value: string) => {
    const current = selectedIntegrations;
    const updated = checked
      ? [...current, value]
      : current.filter((item: string) => item !== value);
    setValue("integrations", updated);
  };

  return (
    <div className="space-y-6">
      <SelectField
        label="Preferred Currency"
        name="currency"
        options={CURRENCIES}
        placeholder="Select currency"
        required
      />

      <SelectField
        label="Language Preference"
        name="language"
        options={LANGUAGES}
        placeholder="Select language"
        required
      />

      <div className="space-y-4">
        <Label>Integrations Needed</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INTEGRATIONS.map((integration) => (
            <div key={integration.value} className="flex items-center space-x-2">
              <Checkbox
                id={integration.value}
                checked={selectedIntegrations.includes(integration.value)}
                onCheckedChange={(checked) =>
                  handleIntegrationChange(!!checked, integration.value)
                }
              />
              <Label htmlFor={integration.value}>{integration.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <NumberInputField
        label="Staff Access"
        name="staffAccess"
        placeholder="Number of staff members to invite"
        min={0}
        required
      />

      <InputField
        label="Custom Domain"
        name="customDomain"
        placeholder="yourdomain.com"
        helperText="Leave empty to use {tenant}.saasapp.com"
      />
    </div>
  );
}

AdvancedSettingsForm.fields = [
  "currency",
  "language",
  "integrations",
  "staffAccess",
  "customDomain",
];
