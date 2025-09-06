import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
      <FormField
        label="Preferred Currency"
        error={errors.currency?.message?.toString()}
      >
        <Select
          onValueChange={(value) => setValue("currency", value)}
          defaultValue=""
        >
          <SelectTrigger>
            <SelectValue placeholder="Select currency" />
          </SelectTrigger>
          <SelectContent>
            {CURRENCIES.map((currency) => (
              <SelectItem key={currency.value} value={currency.value}>
                {currency.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField
        label="Language Preference"
        error={errors.language?.message?.toString()}
      >
        <Select
          onValueChange={(value) => setValue("language", value)}
          defaultValue=""
        >
          <SelectTrigger>
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {LANGUAGES.map((language) => (
              <SelectItem key={language.value} value={language.value}>
                {language.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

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

      <FormField
        label="Staff Access"
        error={errors.staffAccess?.message?.toString()}
      >
        <Input
          type="number"
          {...register("staffAccess", { valueAsNumber: true })}
          placeholder="Number of staff members to invite"
          min={0}
        />
      </FormField>

      <FormField
        label="Custom Domain"
        error={errors.customDomain?.message?.toString()}
        optional
      >
        <Input
          {...register("customDomain")}
          placeholder="yourdomain.com"
        />
        <p className="text-sm text-muted-foreground mt-1">
          Leave empty to use {"{tenant}"}.saasapp.com
        </p>
      </FormField>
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
