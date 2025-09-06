import { InputField } from "@/components/form-inputs/input-field";
// import { SelectField } from "@/components/form-inputs/select-field";
import { useFormContext } from "react-hook-form";
// import { SelectField } from "./select-field";

const BUSINESS_TYPES = [
  { value: "RETAIL", label: "Retail" },
  { value: "SALON", label: "Salon" },
  { value: "PHARMACY", label: "Pharmacy" },
  { value: "RESTAURANT", label: "Restaurant" },
  { value: "OTHER", label: "Other" },
];

const SHOP_SIZES = [
  { value: "SMALL", label: "Small" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LARGE", label: "Large" },
];

export function BusinessDetailsForm() {
  // useFormContext is still needed if you access form state, but Controller handles the rest
  useFormContext();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
      {/* <SelectField
        name="businessType"
        label="Business Type"
        placeholder="Select business type"
        options={BUSINESS_TYPES}
      /> */}

      <InputField
        name="industry"
        label="Industry / Category"
        placeholder="e.g., Fashion, Food & Beverage, etc."
      />

      <InputField
        name="registrationNumber"
        label="Business Registration Number"
        placeholder="e.g., GSTIN, VAT number"
      />

      <InputField
        name="taxNumber"
        label="PAN/TIN Number"
        placeholder="Tax identification number"
        
      />

      {/* <SelectField
        name="shopSize"
        label="Shop Size"
        placeholder="Select shop size"
        options={SHOP_SIZES}
      /> */}

      <InputField
        name="employeeCount"
        label="Number of Staff/Employees"
        type="number"
        placeholder="Number of employees"
      />
    </div>
  );
}

BusinessDetailsForm.fields = [
  "businessType",
  "industry",
  "registrationNumber",
  "taxNumber",
  "shopSize",
  "employeeCount",
];
