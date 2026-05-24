import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../../../config/enums/appointment.enums";

interface AppointmentSchemaMessages {
  patientRequired: string;
  dateRequired: string;
  unavailableDay: string;
  timeRequired: string;
  notesMaxLength: string;
  unavailableTime: string;
}

interface CreateAppointmentSchemaOptions {
  messages: AppointmentSchemaMessages;
  isDateBookable?: (date: string) => boolean;
  isTimeAvailable?: (date: string, time: string) => boolean;
}

export function createAppointmentSchema({
  messages,
  isDateBookable,
  isTimeAvailable,
}: CreateAppointmentSchemaOptions) {
  return z
    .object({
      patient_id: z
        .number({ error: messages.patientRequired })
        .int()
        .positive(messages.patientRequired),

      appointmentDate: z
        .string()
        .min(1, messages.dateRequired)
        .refine((date) => (isDateBookable ? isDateBookable(date) : true), {
          message: messages.unavailableDay,
        }),

      appointmentTime: z
        .string()
        .min(1, messages.timeRequired),

      status: z.enum(APPOINTMENT_STATUSES).optional(),

      notes: z
        .string()
        .max(1000, messages.notesMaxLength)
        .optional(),
    })
    .refine(
      (data) =>
        isTimeAvailable
          ? isTimeAvailable(data.appointmentDate, data.appointmentTime)
          : true,
      {
        message: messages.unavailableTime,
        path: ["appointmentTime"],
      },
    );
}

export type AppointmentFormData = z.infer<ReturnType<typeof createAppointmentSchema>>;
