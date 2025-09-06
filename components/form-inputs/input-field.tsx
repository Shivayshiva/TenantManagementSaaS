"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  helperText?: string;
  tooltip?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
}

export function InputField({
  label,
  name,
  helperText,
  tooltip,
  leftIcon,
  rightIcon,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  className,
  required,
  ...props
}: InputFieldProps) {
  const { register, formState } = useFormContext() || {};
  const fieldError = formState?.errors?.[name];
  const isError = error || !!fieldError;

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
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {leftIcon}
          </div>
        )}
        <Input
          {...register(name)}
          {...props}
          id={name}
          name={name}
          className={cn(
            "border-[1.5px] border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 focus-visible:border-primary",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            isError && "border-destructive focus-visible:ring-destructive",
            className
          )}
          aria-describedby={`${name}-error`}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {rightIcon}
          </div>
        )}
      </div>
      {helperText && !isError && (
        <p className="text-sm text-muted-foreground">{helperText}</p>
      )}
      {isError && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {errorMessage || fieldError?.message?.toString()}
        </p>
      )}
    </div>
  );
}
