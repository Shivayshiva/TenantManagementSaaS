"use client"

import React from "react"
import { useForm, FormProvider } from "react-hook-form"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { InputField, SelectField } from "@/components/form-inputs"

export interface FilterField {
  name: string
  label: string
  type: "text" | "select" | "number" | "date"
  options?: { label: string; value: string | number }[]
}

interface TableFilterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  fields: FilterField[]
  onApplyFilters: (filters: Record<string, any>) => void
  currentFilters: Record<string, any>
}

export function TableFilterModal({
  open,
  onOpenChange,
  fields,
  onApplyFilters,
  currentFilters,
}: TableFilterModalProps) {
  const methods = useForm({
    defaultValues: currentFilters,
  })

  const { handleSubmit, reset, watch } = methods

  const handleApply = handleSubmit((data) => {
    onApplyFilters(data)
    onOpenChange(false)
  })

  const handleReset = () => {
    const emptyFilters = Object.keys(currentFilters).reduce((acc, key) => {
      acc[key] = ""
      return acc
    }, {} as Record<string, any>)
    reset(emptyFilters)
    onApplyFilters(emptyFilters)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filter Data</DialogTitle>
        </DialogHeader>
        <FormProvider {...methods}>
          <form onSubmit={handleApply} className="space-y-4">
            <div className="grid gap-4 py-4">
              {fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  {field.type === "select" ? (
                    <SelectField
                      label={field.label}
                      name={field.name}
                      options={field.options?.map(option => ({
                        value: option.value.toString(),
                        label: option.label
                      })) || []}
                      placeholder={`Select ${field.label}`}
                      containerClassName="w-full"
                    />
                  ) : field.type === "number" ? (
                    <InputField
                      label={field.label}
                      name={field.name}
                      type="number"
                      containerClassName="w-full"
                    />
                  ) : (
                    <InputField
                      label={field.label}
                      name={field.name}
                      type={field.type}
                      containerClassName="w-full"
                    />
                  )}
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleReset}>
                Reset
              </Button>
              <Button type="submit">Apply Filters</Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}
