import { User, Mail, Phone } from "lucide-react";
import {
  InputField,
  PasswordInputField,
  PhoneInputField,
} from "@/components/form-inputs";
import { ImageUpload } from "@/components/ui/image-upload";
import { useFormContext } from "react-hook-form";

export function BasicDetailsForm() {
  const { register } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2  space-y-2 gap-6">
        <InputField
          label="Full Name"
          name="fullName"
          placeholder="John Doe"
          leftIcon={<User className="h-4 w-4" />}
          required
          tooltip="Enter the full name of the tenant owner"
        />

        <InputField
          label="Business Name"
          name="businessName"
          placeholder="Your Business Name"
          required
          tooltip="Enter your company or business name"
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="email@example.com"
          leftIcon={<Mail className="h-4 w-4" />}
          required
          tooltip="This email will be used for login and communications"
        />

        <PhoneInputField
          label="Phone Number"
          name="phoneNumber"
          placeholder="123-456-7890"
          required
          tooltip="Enter your business phone number for WhatsApp/SMS alerts"
        />

        <PasswordInputField
          label="Password"
          name="password"
          placeholder="••••••••"
          required
          strengthIndicator
          tooltip="Create a strong password with at least 8 characters"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Profile Image / Shop Logo
          <span className="text-sm text-muted-foreground ml-1">(Optional)</span>
        </label>
        <ImageUpload
          accept="image/*"
          maxSize={5 * 1024 * 1024} // 5MB
          {...register("profileImage")}
        />
        <p className="text-sm text-muted-foreground">
          Upload your business logo or profile image (max 5MB)
        </p>
      </div>
    </div>
  );
}

BasicDetailsForm.fields = [
  "fullName",
  "businessName",
  "email",
  "phoneNumber",
  "password",
  "profileImage",
];
