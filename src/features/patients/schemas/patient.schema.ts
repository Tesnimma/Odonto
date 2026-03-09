import { z } from "zod";

export const patientSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be less than 100 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .min(6, "Phone number must be at least 6 characters")
    .max(20, "Phone number is too long"),

  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required"),

  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(255, "Address is too long"),

  bloodType: z.enum(["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"], {
     error: "Please select a blood type",
  }),

  medicalHistory: z.object({
    smoker: z.boolean(),
    pregnant: z.boolean(),
    allergies: z.array(z.string()),
    medications: z.array(z.string()),
    chronicDiseases: z.array(z.string()),
  }),
});

export type PatientFormData = z.infer<typeof patientSchema>;