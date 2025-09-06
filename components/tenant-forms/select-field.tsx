 "use client";
 
 import * as React from "react";
 import { Controller, useFormContext } from "react-hook-form";
 import {
   Select,
   SelectContent,
   SelectPortal,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import { FormField } from "@/components/ui/form-field";
 import { cn } from "@/lib/utils";
 
 interface SelectFieldProps {
   name: string;
   label: string;
   placeholder?: string;
   options: { value: string; label: string }[];
   error?: boolean;
   errorMessage?: string;
   containerClassName?: string;
   tooltip?: string;
   optional?: boolean;
   required?: boolean;
   leftIcon?: React.ReactNode;
   rightIcon?: React.ReactNode;
 }
 
 export function SelectField({
   name,
   label,
   placeholder,
   options,
   containerClassName,
   tooltip,
   optional,
   required,
   leftIcon,
   rightIcon,
 }: SelectFieldProps) {
   const {
     control,
     formState: { errors },
   } = useFormContext();
 
   const error = errors[name];
 
   return (
     <Controller
       name={name}
       control={control}
       render={({ field }) => (
         <FormField
           label={label}
           error={error?.message as string}
           containerClassName={containerClassName}
           tooltip={tooltip}
           optional={optional}
           required={required}
         >
           <div className="relative flex items-center">
             {leftIcon && (
               <div className="pointer-events-none absolute left-3">
                 {leftIcon}
               </div>
             )}
             <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
               <SelectTrigger
                 className={cn({
                   "pl-10": leftIcon,
                   "pr-10": rightIcon,
                 })}
               >
                 <SelectValue placeholder={placeholder} />
               </SelectTrigger>
               <SelectPortal>
                 <SelectContent>
                   {options.map((option) => (
                     <SelectItem key={option.value} value={option.value}>
                       {option.label}
                     </SelectItem>
                   ))}
                 </SelectContent>
               </SelectPortal>
             </Select>
             {rightIcon && <div className="absolute right-3">{rightIcon}</div>}
           </div>
         </FormField>
       )}
     />
   );
 }