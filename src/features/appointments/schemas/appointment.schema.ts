import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../../../config/enums/appointment.enums";

export const appointmentSchema = z.object({
  patient_id: z
    .number({ error: "Please select a patient" })
    .int()
    .positive("Please select a patient"),

  appointmentDate: z.string().min(1, "Appointment date is required"),

  appointmentTime: z.string().min(1, "Appointment time is required"),

  status: z.enum(APPOINTMENT_STATUSES),

  notes: z
    .string()
    .max(1000, "Notes must be less than 1000 characters")
    .optional(),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;
