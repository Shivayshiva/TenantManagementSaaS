"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { SelectField, SelectOption } from "./select-field";

// Example usage of the SelectField component
export function SelectFieldExample() {
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      country: "",
      skills: [],
      priority: "",
    },
  });

  const countryOptions: SelectOption[] = [
    { value: "us", label: "United States" },
    { value: "uk", label: "United Kingdom" },
    { value: "ca", label: "Canada" },
    { value: "au", label: "Australia" },
    { value: "de", label: "Germany" },
    { value: "fr", label: "France" },
  ];

  const skillOptions: SelectOption[] = [
    { value: "react", label: "React" },
    { value: "typescript", label: "TypeScript" },
    { value: "nodejs", label: "Node.js" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
  ];

  const priorityOptions: SelectOption[] = [
    { value: "low", label: "Low Priority" },
    { value: "medium", label: "Medium Priority" },
    { value: "high", label: "High Priority" },
    { value: "urgent", label: "Urgent" },
  ];

  const onSubmit = (data: any) => {
    console.log("Form data:", data);
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold">SelectField Examples</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Single Select - Basic */}
        <SelectField
          name="country"
          label="Country"
          options={countryOptions}
          placeholder="Select your country"
          helperText="Choose your country of residence"
          required
        />

        {/* Multi Select - Searchable with max selection */}
        <SelectField
          name="skills"
          label="Skills"
          options={skillOptions}
          placeholder="Select your skills"
          helperText="Choose up to 5 skills"
          multiple
          searchable
          maxSelected={5}
          clearable
        />

        {/* Single Select - With tooltip and clearable */}
        <SelectField
          name="priority"
          label="Priority Level"
          options={priorityOptions}
          placeholder="Select priority"
          tooltip="This determines how quickly your request will be processed"
          clearable
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

      {/* Display current form values */}
      <div className="mt-6 p-4 bg-gray-100 rounded-md">
        <h3 className="font-semibold mb-2">Current Form Values:</h3>
        <pre className="text-sm">
          {JSON.stringify(watch(), null, 2)}
        </pre>
      </div>
    </div>
  );
}
