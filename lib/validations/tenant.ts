import * as z from "zod";

export const tenantFormSchema = z.object({
  // Basic Details
  fullName: z.string().min(2, "Name must be at least 2 characters").optional(),
  businessName: z.string().min(2, "Business name must be at least 2 characters").optional(),
  email: z.string().email("Please enter a valid email address").optional(),
  phoneNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number").optional(),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase and numbers").optional(),
  profileImage: z.any().optional(),

  // Business Details
  businessType: z.enum([
    "RETAIL",
    "SALON",
    "PHARMACY",
    "RESTAURANT",
    "OTHER"
  ]).optional(),
  industry: z.string().min(2, "Please select an industry").optional(),
  registrationNumber: z.string().optional(),
  taxNumber: z.string().optional(),
  shopSize: z.enum(["SMALL", "MEDIUM", "LARGE"]).optional(),
  employeeCount: z.number().min(1, "Must have at least 1 employee").optional(),

  // Address & Location
  country: z.string().min(2, "Please select a country").optional(),
  state: z.string().min(2, "Please enter a state/region").optional(),
  city: z.string().min(2, "Please enter a city").optional(),
  zipCode: z.string().min(4, "Please enter a valid zip/postal code").optional(),
  address: z.string().min(10, "Please enter a detailed address").optional(),
  location: z.object({
    lat: z.number().optional(),
    lng: z.number().optional(),
  }).optional(),

  // Subscription & Billing
  plan: z.enum(["FREE", "STANDARD", "PRO", "ENTERPRISE"]).optional(),
  billingCycle: z.enum(["MONTHLY", "YEARLY"]).optional(),
  paymentMethod: z.enum([
    "CREDIT_CARD",
    "UPI",
    "STRIPE",
    "RAZORPAY",
    "PAYPAL"
  ]).optional(),
  billingAddress: z.string().min(10, "Please enter a billing address").optional(),
  taxId: z.string().optional(),

  // Advanced Settings
  currency: z.string().min(3, "Please select a currency").optional(),
  language: z.string().min(2, "Please select a language").optional(),
  integrations: z.array(z.string()).optional(),
  staffAccess: z.number().min(0).optional(),
  customDomain: z.string().optional(),

  // Agreement
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }).optional(),
  privacyAccepted: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy",
  }).optional(),
  marketingConsent: z.boolean().optional(),
});
