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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

const PLANS = [
  {
    value: "FREE",
    label: "Free",
    price: { monthly: 0, yearly: 0 },
    features: ["Basic features", "Up to 100 products", "Email support"],
  },
  {
    value: "STANDARD",
    label: "Standard",
    price: { monthly: 29, yearly: 290 },
    features: ["All Free features", "Up to 1000 products", "Priority support"],
  },
  {
    value: "PRO",
    label: "Pro",
    price: { monthly: 79, yearly: 790 },
    features: ["All Standard features", "Unlimited products", "24/7 support"],
  },
  {
    value: "ENTERPRISE",
    label: "Enterprise",
    price: { monthly: "Custom", yearly: "Custom" },
    features: ["All Pro features", "Custom features", "Dedicated support"],
  },
];

const PAYMENT_METHODS = [
  { value: "CREDIT_CARD", label: "Credit Card" },
  { value: "UPI", label: "UPI" },
  { value: "STRIPE", label: "Stripe" },
  { value: "RAZORPAY", label: "Razorpay" },
  { value: "PAYPAL", label: "PayPal" },
];

export function SubscriptionBillingForm() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const billingCycle = watch("billingCycle") || "MONTHLY";
  const selectedPlan = watch("plan");

  return (
    <div className="space-y-6">
      <FormField
        label="Billing Cycle"
        error={errors.billingCycle?.message?.toString()}
      >
        <RadioGroup
          onValueChange={(value) => setValue("billingCycle", value)}
          defaultValue="MONTHLY"
          className="flex gap-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="MONTHLY" />
            <Label>Monthly</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="YEARLY" />
            <Label>Yearly (Save 20%)</Label>
          </div>
        </RadioGroup>
      </FormField>

      <div className="space-y-2">
        <Label>Plan Selection</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLANS.map((plan) => (
            <Card
              key={plan.value}
              className={`p-4 cursor-pointer transition-colors ${
                selectedPlan === plan.value
                  ? "border-primary"
                  : "hover:border-primary/50"
              }`}
              onClick={() => setValue("plan", plan.value)}
            >
              <div className="font-semibold">{plan.label}</div>
              <div className="text-2xl font-bold mt-2">
                {typeof plan.price[billingCycle.toLowerCase()] === "number"
                  ? `$${plan.price[billingCycle.toLowerCase()]}`
                  : plan.price[billingCycle.toLowerCase()]}
                {typeof plan.price[billingCycle.toLowerCase()] === "number" && (
                  <span className="text-sm font-normal text-muted-foreground">
                    /{billingCycle === "MONTHLY" ? "mo" : "yr"}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        {errors.plan && (
          <p className="text-sm text-destructive mt-1">
            {errors.plan.message?.toString()}
          </p>
        )}
      </div>

      <FormField
        label="Payment Method"
        error={errors.paymentMethod?.message?.toString()}
      >
        <Select
          onValueChange={(value) => setValue("paymentMethod", value)}
          defaultValue=""
        >
          <SelectTrigger>
            <SelectValue placeholder="Select payment method" />
          </SelectTrigger>
          <SelectContent>
            {PAYMENT_METHODS.map((method) => (
              <SelectItem key={method.value} value={method.value}>
                {method.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField
        label="Billing Address"
        error={errors.billingAddress?.message?.toString()}
      >
        <Input
          {...register("billingAddress")}
          placeholder="Enter billing address"
        />
      </FormField>

      <FormField
        label="Tax ID"
        error={errors.taxId?.message?.toString()}
        optional
      >
        <Input
          {...register("taxId")}
          placeholder="Enter tax ID (if applicable)"
        />
      </FormField>
    </div>
  );
}

SubscriptionBillingForm.fields = [
  "plan",
  "billingCycle",
  "paymentMethod",
  "billingAddress",
  "taxId",
];
