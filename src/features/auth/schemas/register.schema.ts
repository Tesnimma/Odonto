import { z } from "zod";

export const registerSchema = z
  .object({
    firstName: z.string().min(1, "validation.firstNameRequired"),
    lastName: z.string().min(1, "validation.lastNameRequired"),
    email: z
      .string()
      .min(1, "validation.emailRequired")
      .email("validation.emailInvalid"),
    password: z.string().min(8, "validation.passwordMinLength"),
    password_confirmation: z
      .string()
      .min(1, "validation.confirmPasswordRequired"),
    plan: z.enum(["monthly", "yearly"], {
      error: "validation.planRequired",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "register.passwordsMismatch",
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
