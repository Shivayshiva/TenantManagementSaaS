"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
  helperText?: string;
  tooltip?: string;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
  showCharacterCount?: boolean;
  maxLength?: number;
}

export function TextareaField({
  label,
  name,
  helperText,
  tooltip,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  className,
  required,
  showCharacterCount,
  maxLength,
  onChange,
  value,
  ...props
}: TextareaFieldProps) {
  const { register, formState } = useFormContext() || {};
  const fieldError = formState?.errors?.[name];
  const isError = error || !!fieldError;
  const [characterCount, setCharacterCount] = React.useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e);
    if (showCharacterCount) {
      setCharacterCount(e.target.value.length);
    }
  };

  React.useEffect(() => {
    if (showCharacterCount && value) {
      setCharacterCount(String(value).length);
    }
  }, [value, showCharacterCount]);

  return (
    <div className={cn("space-y-2", containerClassName)}>
      <div className="flex items-center justify-between">
        <Label
          htmlFor={name}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            labelClassName
          )}
        >
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
        {tooltip && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger type="button">
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <Textarea
        {...register(name)}
        {...props}
        id={name}
        name={name}
        onChange={handleChange}
        value={value}
        className={cn(
          isError && "border-destructive focus-visible:ring-destructive",
          className
        )}
        aria-describedby={`${name}-error`}
        maxLength={maxLength}
      />
      <div className="flex justify-between items-center min-h-[20px]">
        {(helperText || isError) && (
          <p
            className={cn(
              "text-sm",
              isError ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {isError ? errorMessage || fieldError?.message?.toString() : helperText}
          </p>
        )}
        {showCharacterCount && (
          <p
            className={cn(
              "text-sm text-muted-foreground ml-auto",
              maxLength && characterCount >= maxLength && "text-destructive"
            )}
          >
            {characterCount}
            {maxLength && ` / ${maxLength}`}
          </p>
        )}
      </div>
    </div>
  );
}
