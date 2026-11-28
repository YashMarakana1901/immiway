import { z } from "zod";

export const enquiryTypes = [
  "Skilled Migration (189 / 190 / 491 / 191)",
  "Employer Sponsored (482 / 186 / 494 / 407)",
  "Student or Graduate Visa (500 / 485)",
  "Family or Partner Visa",
  "Visitor Visa (600)",
  "Skills Assessment",
  "ART Appeal or NOICC Response",
  "General Migration Enquiry",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or mobile number.")
    .max(30, "Phone number is too long."),
  enquiryType: z.string().min(1, "Please select an enquiry type."),
  currentVisaStatus: z
    .string()
    .trim()
    .min(2, "Please share your current visa or location status.")
    .max(120, "Please keep this under 120 characters."),
  visaExpiryDate: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your situation (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you agree to our Privacy Policy.",
  }),
  // Honeypot field for spam protection — must remain empty
  website: z.string().max(0).optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

