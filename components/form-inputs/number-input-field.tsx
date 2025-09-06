"use client";

import * as React from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputField } from "./input-field";
import { cn } from "@/lib/utils";

interface NumberInputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  helperText?: string;
  tooltip?: string;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
  showStepper?: boolean;
  minValue?: number;
  maxValue?: number;
  step?: number;
  formatValue?: (value: number) => string;
  onValueChange?: (value: number) => void;
}

export function NumberInputField({
  label,
  name,
  helperText,
  tooltip,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  className,
  showStepper = false,
  minValue,
  maxValue,
  step = 1,
  formatValue,
  onValueChange,
  value,
  onChange,
  ...props
}: NumberInputFieldProps) {
  const handleIncrement = () => {
    const currentValue = Number(value) || 0;
    const newValue = currentValue + step;
    if (maxValue === undefined || newValue <= maxValue) {
      const event = {
        target: { value: String(newValue), name },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
      onValueChange?.(newValue);
    }
  };

  const handleDecrement = () => {
    const currentValue = Number(value) || 0;
    const newValue = currentValue - step;
    if (minValue === undefined || newValue >= minValue) {
      const event = {
        target: { value: String(newValue), name },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
      onValueChange?.(newValue);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    if (
      !isNaN(newValue) &&
      (minValue === undefined || newValue >= minValue) &&
      (maxValue === undefined || newValue <= maxValue)
    ) {
      onChange?.(e);
      onValueChange?.(newValue);
    }
  };

  return (
    <div className={containerClassName}>
      <InputField
        type="number"
        label={label}
        name={name}
        helperText={helperText}
        tooltip={tooltip}
        labelClassName={labelClassName}
        error={error}
        errorMessage={errorMessage}
        value={formatValue ? formatValue(Number(value)) : value}
        onChange={handleChange}
        className={cn(
          showStepper && "text-center appearance-none",
          className
        )}
        min={minValue}
        max={maxValue}
        step={step}
        {...props}
        rightIcon={
          showStepper && (
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-6 w-6"
                onClick={handleDecrement}
                disabled={minValue !== undefined && Number(value) <= minValue}
              >
                <MinusIcon className="h-3 w-3" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-6 w-6"
                onClick={handleIncrement}
                disabled={maxValue !== undefined && Number(value) >= maxValue}
              >
                <PlusIcon className="h-3 w-3" />
              </Button>
            </div>
          )
        }
      />
    </div>
  );
}
