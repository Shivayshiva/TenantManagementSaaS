"use client"

import React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
  const [filters, setFilters] = React.useState<Record<string, any>>(currentFilters)

  const handleFilterChange = (name: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleApply = () => {
    onApplyFilters(filters)
    onOpenChange(false)
  }

  const handleReset = () => {
    const emptyFilters = Object.keys(filters).reduce((acc, key) => {
      acc[key] = ""
      return acc
    }, {} as Record<string, any>)
    setFilters(emptyFilters)
    onApplyFilters(emptyFilters)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filter Data</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {fields.map((field) => (
            <div key={field.name} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={field.name} className="text-right">
                {field.label}
              </Label>
              {field.type === "select" ? (
                <Select
                  value={filters[field.name] || ""}
                  onValueChange={(value) => handleFilterChange(field.name, value)}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder={`Select ${field.label}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options?.map((option) => (
                      <SelectItem key={option.value.toString()} value={option.value.toString()}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={field.name}
                  type={field.type}
                  value={filters[field.name] || ""}
                  onChange={(e) => handleFilterChange(field.name, e.target.value)}
                  className="col-span-3"
                />
              )}
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
          <Button onClick={handleApply}>Apply Filters</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
