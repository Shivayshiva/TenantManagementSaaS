import { useFormContext } from "react-hook-form";
import { InputField, SelectField } from "@/components/form-inputs";
// import { Button } from "@/components/ui/button";
// import { MapPin } from "lucide-react";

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
    setValue,
    // watch,
  } = useFormContext();

  // const handleLocationPick = () => {
  //   if ("geolocation" in navigator) {
  //     navigator.geolocation.getCurrentPosition((position) => {
  //       setValue("location", {
  //         lat: position.coords.latitude,
  //         lng: position.coords.longitude,
  //       });
  //     });
  //   }
  // };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField
          label="Country"
          name="country"
          options={COUNTRIES}
          placeholder="Select your country"
          required
        />

        <InputField
          label="State / Region"
          name="state"
          placeholder="Enter your state or region"
          required
        />

        <InputField
          label="City"
          name="city"
          placeholder="Enter your city"
          required
        />

        <InputField
          label="Pin Code / Zip Code"
          name="zipCode"
          placeholder="Enter postal code"
          required
        />
      </div>

      <InputField
        label="Shop Address"
        name="address"
        placeholder="Street address + Landmark"
        required
      />

      {/* <div className="space-y-2">
        <label className="text-sm font-medium leading-none">
          Google Maps Location
        </label>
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
      </div> */}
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
