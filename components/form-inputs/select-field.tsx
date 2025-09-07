"use client";

import * as React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Info, X, Check, ChevronDown } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectFieldProps {
  label: string;
  name: string;
  options: SelectOption[];
  placeholder?: string;
  helperText?: string;
  tooltip?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  error?: boolean;
  errorMessage?: string;
  required?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  multiple?: boolean;
  maxSelected?: number;
  className?: string;
}

export function SelectField({
  label,
  name,
  options,
  placeholder = "Select an option...",
  helperText,
  tooltip,
  leftIcon,
  rightIcon,
  containerClassName,
  labelClassName,
  error,
  errorMessage,
  required,
  disabled,
  searchable = false,
  clearable = false,
  multiple = false,
  maxSelected,
  className,
}: SelectFieldProps) {
  const { control, formState } = useFormContext() || {};
  const fieldError = formState?.errors?.[name];
  const isError = error || !!fieldError;
  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");

  const filteredOptions = React.useMemo(() => {
    if (!searchable || !searchValue) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [options, searchValue, searchable]);

  const handleSingleSelect = (value: string, onChange: (value: string) => void) => {
    onChange(value);
    setOpen(false);
  };

  const handleMultiSelect = (
    value: string,
    currentValues: string[],
    onChange: (values: string[]) => void
  ) => {
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    
    if (maxSelected && newValues.length > maxSelected) {
      return;
    }
    
    onChange(newValues);
  };

  const removeSelected = (
    value: string,
    currentValues: string[],
    onChange: (values: string[]) => void
  ) => {
    onChange(currentValues.filter((v) => v !== value));
  };

  const clearSelection = (onChange: (value: string | string[]) => void) => {
    onChange(multiple ? [] : "");
  };

  const getSelectedLabels = (values: string | string[]) => {
    if (multiple) {
      const selectedValues = Array.isArray(values) ? values : [];
      return selectedValues
        .map((value) => options.find((opt) => opt.value === value)?.label)
        .filter(Boolean);
    }
    return options.find((opt) => opt.value === values)?.label;
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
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

          {multiple ? (
            // Multi-select implementation
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className={cn(
                    "w-full justify-between border-[1.5px] border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 focus-visible:border-primary",
                    isError && "border-destructive focus-visible:ring-destructive",
                    className
                  )}
                  disabled={disabled}
                >
                  <div className="flex flex-wrap gap-1 flex-1 min-w-0">
                    {Array.isArray(field.value) && field.value.length > 0 ? (
                      field.value.map((value) => {
                        const option = options.find((opt) => opt.value === value);
                        return (
                          <Badge
                            key={value}
                            variant="secondary"
                            className="text-xs"
                          >
                            {option?.label}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeSelected(value, field.value, field.onChange);
                              }}
                              className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        );
                      })
                    ) : (
                      <span className="text-muted-foreground">{placeholder}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {clearable && field.value && field.value.length > 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          clearSelection(field.onChange);
                        }}
                        className="hover:bg-destructive/20 rounded-full p-0.5"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
                  </div>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <Command>
                  {searchable && (
                    <CommandInput
                      placeholder="Search options..."
                      value={searchValue}
                      onValueChange={setSearchValue}
                    />
                  )}
                  <CommandList>
                    <CommandEmpty>No options found.</CommandEmpty>
                    <CommandGroup>
                      {filteredOptions.map((option) => (
                        <CommandItem
                          key={option.value}
                          value={option.value}
                          onSelect={() =>
                            handleMultiSelect(
                              option.value,
                              field.value || [],
                              field.onChange
                            )
                          }
                          disabled={option.disabled}
                          className="flex items-center gap-2"
                        >
                          <div
                            className={cn(
                              "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                              Array.isArray(field.value) && field.value.includes(option.value)
                                ? "bg-primary text-primary-foreground"
                                : "opacity-50 [&_svg]:invisible"
                            )}
                          >
                            <Check className="h-3 w-3" />
                          </div>
                          {option.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          ) : (
            // Single select implementation
            <div className="relative">
              {leftIcon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10">
                  {leftIcon}
                </div>
              )}
              <Select
                onValueChange={(value) => handleSingleSelect(value, field.onChange)}
                value={field.value || ""}
                disabled={disabled}
              >
                <SelectTrigger
                  className={cn(
                    "w-full border-[1.5px] border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 focus-visible:border-primary",
                    leftIcon && "pl-10",
                    rightIcon && "pr-10",
                    isError && "border-destructive focus-visible:ring-destructive",
                    className
                  )}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {clearable && field.value && (
                    <SelectItem value="">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4" />
                        Clear selection
                      </div>
                    </SelectItem>
                  )}
                  {options.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {rightIcon && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {rightIcon}
                </div>
              )}
            </div>
          )}

          {helperText && !isError && (
            <p className="text-sm text-muted-foreground">{helperText}</p>
          )}
          {isError && (
            <p className="text-sm text-destructive">
              {errorMessage || fieldError?.message?.toString()}
            </p>
          )}
          {multiple && maxSelected && Array.isArray(field.value) && field.value.length >= maxSelected && (
            <p className="text-sm text-muted-foreground">
              Maximum {maxSelected} selections allowed
            </p>
          )}
        </div>
      )}
    />
  );
}
