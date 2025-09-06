"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputField } from "./input-field";

interface PasswordInputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  helperText?: string;
  tooltip?: string;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
  strengthIndicator?: boolean;
}

export function PasswordInputField({
  label,
  name,
  helperText,
  tooltip,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  className,
  strengthIndicator,
  ...props
}: PasswordInputFieldProps) {
  const [showPassword, setShowPassword] = React.useState(false);
  const [strength, setStrength] = React.useState({
    score: 0,
    message: "",
  });

  const calculatePasswordStrength = (password: string) => {
    let score = 0;
    let message = "";

    if (password.length === 0) {
      return { score: 0, message: "" };
    }

    // Length check
    if (password.length >= 12) {
      score += 3;
    } else if (password.length >= 8) {
      score += 2;
    }

    // Complexity checks
    if (/[A-Z]/.test(password)) score += 1; // Uppercase
    if (/[a-z]/.test(password)) score += 1; // Lowercase
    if (/[0-9]/.test(password)) score += 1; // Numbers
    if (/[^A-Za-z0-9]/.test(password)) score += 1; // Special characters

    // Score messages
    if (score <= 3) message = "Weak";
    else if (score <= 5) message = "Moderate";
    else message = "Strong";

    return { score: Math.min(score, 7), message };
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log("sdfjdjsdlfjdoprksd",e.target.value);

    props.onChange?.(e);
    if (strengthIndicator) {
      setStrength(calculatePasswordStrength(e.target.value));
    }
  };

  const strengthColors = {
    Weak: "bg-destructive",
    Moderate: "bg-yellow-500",
    Strong: "bg-green-500",
  };

  return (
    <div className={containerClassName}>
      <InputField
        type={showPassword ? "text" : "password"}
        label={label}
        name={name}
        helperText={helperText}
        tooltip={tooltip}
        labelClassName={labelClassName}
        error={error}
        errorMessage={errorMessage}
        className={className}
        onChange={handleChange}
        {...props}
        rightIcon={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 p-0"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        }
      />
      {strengthIndicator && strength.message && (
        <div className="mt-2 space-y-1">
          <div className="flex justify-between text-xs">
            <span>Password Strength:</span>
            <span
              className={
                strength.message === "Strong"
                  ? "text-green-500"
                  : strength.message === "Moderate"
                  ? "text-yellow-500"
                  : "text-destructive"
              }
            >
              {strength.message}
            </span>
          </div>
          <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                strengthColors[strength.message as keyof typeof strengthColors]
              }`}
              style={{
                width: `${(strength.score / 7) * 100}%`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
