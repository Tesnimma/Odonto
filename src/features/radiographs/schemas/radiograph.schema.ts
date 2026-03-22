import { z } from "zod";
import { RADIOGRAPH_IMAGE_TYPES } from "../../../config/enums/radiograph.enum";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

interface RadiographSchemaMessages {
  patientRequired: string;
  imageRequired: string;
  imageType: string;
  imageSize: string;
  notesMaxLength: string;
  imageTypeRequired: string;
}

export function createRadiographSchema(messages: RadiographSchemaMessages) {
  return z.object({
    patient_id: z
      .number({ error: messages.patientRequired })
      .int()
      .positive(messages.patientRequired),

    image: z
      .instanceof(File, { message: messages.imageRequired })
      .refine((f) => ACCEPTED_TYPES.includes(f.type), messages.imageType)
      .refine((f) => f.size <= MAX_FILE_SIZE, messages.imageSize),

    imageType: z.enum(RADIOGRAPH_IMAGE_TYPES, { error: messages.imageTypeRequired }),

    notes: z.string().max(1000, messages.notesMaxLength).optional(),
  });
}

export type RadiographUploadFormData = z.infer<ReturnType<typeof createRadiographSchema>>;