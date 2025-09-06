"use client";

import * as React from "react";
import { InputField } from "./input-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface PhoneInputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  name: string;
  helperText?: string;
  tooltip?: string;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
  onChange?: (value: { countryCode: string; number: string }) => void;
  value?: { countryCode: string; number: string };
}

const COUNTRY_CODES = [
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "IN" },
  { code: "+61", country: "AU" },
  { code: "+86", country: "CN" },
  // Add more country codes as needed
];

export function PhoneInputField({
  label,
  name,
  helperText,
  tooltip,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  className,
  onChange,
  value = { countryCode: "+1", number: "" },
  ...props
}: PhoneInputFieldProps) {
  const handleCountryCodeChange = (code: string) => {
    onChange?.({ countryCode: code, number: value.number });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove any non-digit characters except + from the input
    const sanitizedValue = e.target.value.replace(/[^\d+]/g, "");
    onChange?.({ countryCode: value.countryCode, number: sanitizedValue });
  };

  return (
    <div className={containerClassName}>
      <InputField
        type="tel"
        label={label}
        name={name}
        helperText={helperText}
        tooltip={tooltip}
        labelClassName={labelClassName}
        error={error}
        errorMessage={errorMessage}
        value={value.number}
        onChange={handleNumberChange}
        className={cn(className)}
        {...props}
        // leftIcon={
        //   <Select
        //     value={value.countryCode}
        //     onValueChange={handleCountryCodeChange}
        //   >
        //     <SelectTrigger className="absolute left-0 top-0 w-[90px] h-full rounded-r-none border-r bg-muted">
        //       <SelectValue placeholder="+1" />
        //     </SelectTrigger>
        //     <SelectContent>
        //       {COUNTRY_CODES.map((country) => (
        //         <SelectItem key={country.code} value={country.code}>
        //           {country.code} {country.country}
        //         </SelectItem>
        //       ))}
        //     </SelectContent>
        //   </Select>
        // }
      />
    </div>
  );
}
