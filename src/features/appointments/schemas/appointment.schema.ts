import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../../../config/enums/appointment.enums";

function isWorkingDay(dateStr: string): boolean {
  const day = new Date(dateStr).getDay();
  return day !== 0;
}

function isWorkingHour(dateStr: string, timeStr: string): boolean {
  const day = new Date(dateStr).getDay();
  const [hours, minutes] = timeStr.split(":").map(Number);
  const totalMinutes = hours * 60 + minutes;

  if (day === 6) {
    return totalMinutes >= 8 * 60 && totalMinutes < 13 * 60;
  }
  return totalMinutes >= 8 * 60 && totalMinutes < 18 * 60;
}

interface AppointmentSchemaMessages {
  patientRequired: string;
  dateRequired: string;
  noSundays: string;
  timeRequired: string;
  timeHalfHour: string;
  notesMaxLength: string;
  workingHours: string;
}

export function createAppointmentSchema(messages: AppointmentSchemaMessages) {
  return z
    .object({
      patient_id: z
        .number({ error: messages.patientRequired })
        .int()
        .positive(messages.patientRequired),

      appointmentDate: z
        .string()
        .min(1, messages.dateRequired)
        .refine((date) => isWorkingDay(date), {
          message: messages.noSundays,
        }),

      appointmentTime: z
        .string()
        .min(1, messages.timeRequired)
        .refine(
          (time) => {
            const [, minutes] = time.split(":").map(Number);
            return minutes === 0 || minutes === 30;
          },
          { message: messages.timeHalfHour },
        ),

      status: z.enum(APPOINTMENT_STATUSES),

      notes: z
        .string()
        .max(1000, messages.notesMaxLength)
        .optional(),
    })
    .refine(
      (data) => isWorkingHour(data.appointmentDate, data.appointmentTime),
      {
        message: messages.workingHours,
        path: ["appointmentTime"],
      },
    );
}

export type AppointmentFormData = z.infer<ReturnType<typeof createAppointmentSchema>>;
