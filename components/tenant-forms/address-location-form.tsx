import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormField } from "@/components/ui/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

// In a real app, you'd probably want to fetch this from an API
const COUNTRIES = [
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "IN", label: "India" },
];

export function AddressLocationForm() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const handleLocationPick = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setValue("location", {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      });
    }
  };

  return (
    <div className="space-y-4">
      <FormField
        label="Country"
        error={errors.country?.message?.toString()}
      >
        <Select
          onValueChange={(value) => setValue("country", value)}
          defaultValue=""
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your country" />
          </SelectTrigger>
          <SelectContent>
            {COUNTRIES.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField
        label="State / Region"
        error={errors.state?.message?.toString()}
      >
        <Input
          {...register("state")}
          placeholder="Enter your state or region"
        />
      </FormField>

      <FormField
        label="City"
        error={errors.city?.message?.toString()}
      >
        <Input
          {...register("city")}
          placeholder="Enter your city"
        />
      </FormField>

      <FormField
        label="Pin Code / Zip Code"
        error={errors.zipCode?.message?.toString()}
      >
        <Input
          {...register("zipCode")}
          placeholder="Enter postal code"
        />
      </FormField>

      <FormField
        label="Shop Address"
        error={errors.address?.message?.toString()}
      >
        <Input
          {...register("address")}
          placeholder="Street address + Landmark"
        />
      </FormField>

      <FormField
        label="Google Maps Location"
        error={errors.location?.message?.toString()}
        optional
      >
        <Button
          type="button"
          variant="outline"
          onClick={handleLocationPick}
          className="w-full flex items-center gap-2"
        >
          <MapPin className="h-4 w-4" />
          {watch("location") ? "Update Location" : "Pick Current Location"}
        </Button>
        {watch("location") && (
          <p className="text-sm text-muted-foreground">
            Location set: {watch("location.lat")?.toFixed(6)},{" "}
            {watch("location.lng")?.toFixed(6)}
          </p>
        )}
      </FormField>
    </div>
  );
}

AddressLocationForm.fields = [
  "country",
  "state",
  "city",
  "zipCode",
  "address",
  "location",
];
