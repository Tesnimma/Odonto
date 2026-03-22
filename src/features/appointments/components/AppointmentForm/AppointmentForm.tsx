import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import {
  createAppointmentSchema,
  type AppointmentFormData,
} from "../../schemas/appointment.schema";
import {
  useCreateAppointmentMutation,
  useGetAppointmentsByDateQuery,
  useUpdateAppointmentMutation,
} from "../../../../redux/api/appointmentApi";
import type {
  Appointment,
  AppointmentPayload,
} from "../../../../types/appointment.types";
import FormField from "../../../../components/FormField/FormField";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import PatientSearchInput from "../PatientSearchInput/PatientSearchInput";
import {
  Form,
  Section,
  Row,
  TextareaWrapper,
  TextareaLabel,
  Textarea,
  ErrorText,
  Footer,
  ErrorBanner,
} from "./AppointmentForm.styles";
import { APPOINTMENT_STATUSES } from "../../../../config/enums/appointment.enums";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import { encodeString } from "../../../../utils/helpers/encodePayload";

interface AppointmentFormProps {
  appointment?: Appointment;
  onSuccess: () => void;
  onCancel: () => void;
}

function generateTimeSlots(date: string): string[] {
  const day = date ? new Date(date).getDay() : 1;
  const endHour = day === 6 ? 13 : 18;
  const slots: string[] = [];

  for (let h = 8; h < endHour; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }

  return slots;
}

function AppointmentForm({
  appointment,
  onSuccess,
  onCancel,
}: AppointmentFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);
  const isEditing = !!appointment;

  const [createAppointment] = useCreateAppointmentMutation();
  const [updateAppointment] = useUpdateAppointmentMutation();

  const existingDate = appointment?.appointmentDate
    ? appointment.appointmentDate.substring(0, 10)
    : "";
  const existingTime = appointment?.appointmentDate
    ? appointment.appointmentDate.substring(11, 16)
    : "";

  const schema = createAppointmentSchema({
    patientRequired: t("appointments.validation.patientRequired"),
    dateRequired: t("appointments.validation.dateRequired"),
    noSundays: t("appointments.validation.noSundays"),
    timeRequired: t("appointments.validation.timeRequired"),
    timeHalfHour: t("appointments.validation.timeHalfHour"),
    notesMaxLength: t("appointments.validation.notesMaxLength"),
    workingHours: t("appointments.validation.workingHours"),
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      patient_id: appointment?.patient_id ?? (undefined as unknown as number),
      appointmentDate: existingDate,
      appointmentTime: existingTime,
      status: appointment?.status ?? "pending",
      notes: appointment?.notes ?? "",
    },
  });

  const appointmentDate = watch("appointmentDate");
  const { data: appointmentsOnDate } = useGetAppointmentsByDateQuery(
    appointmentDate,
    { skip: !appointmentDate },
  );

  const takenSlots = new Set(
    (appointmentsOnDate ?? [])
      .filter((a) => !isEditing || a.id !== appointment?.id)
      .map((a) => a.appointmentDate.substring(11, 16)),
  );
  const timeSlots = generateTimeSlots(appointmentDate);

  const onSubmit = async (data: AppointmentFormData) => {
    setServerError(null);
    try {
      const appointmentDate = new Date(
        `${data.appointmentDate}T${data.appointmentTime}:00`,
      ).toISOString();

      const appointmentPayload: AppointmentPayload = {
        patient_id: data.patient_id,
        appointmentDate,
        status: data.status,
        notes: encodeString(data.notes),
      };

      if (isEditing) {
        await updateAppointment({
          id: appointment.id,
          payload: appointmentPayload,
        }).unwrap();
      } else {
        await createAppointment(appointmentPayload).unwrap();
      }

      onSuccess();
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit, (e) => console.log(e))}>
      {serverError && <ErrorBanner>{serverError}</ErrorBanner>}

      <Section>
        {/* Patient search */}
        <Controller
          name="patient_id"
          control={control}
          render={({ field }) => (
            <PatientSearchInput
              label={t("appointments.form.patient")}
              value={field.value ?? null}
              onChange={(id) => field.onChange(id)}
              error={errors.patient_id?.message}
              placeholder={t("appointments.form.searchPatient")}
            />
          )}
        />

        {/* Date + Time */}
        <Row>
          <FormField
            label={t("appointments.form.date")}
            type="date"
            error={errors.appointmentDate?.message}
            {...register("appointmentDate")}
          />
          <FormField
            as="select"
            label={t("appointments.form.time")}
            error={errors.appointmentTime?.message}
            {...register("appointmentTime")}
          >
            <option value="">{t("appointments.form.selectTime")}</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} disabled={takenSlots.has(slot)}>
                {slot}{" "}
                {takenSlots.has(slot)
                  ? `(${t("appointments.form.taken")})`
                  : ""}
              </option>
            ))}
          </FormField>
        </Row>

        {/* Status */}
        <FormField
          as="select"
          label={t("appointments.form.status")}
          error={errors.status?.message}
          {...register("status")}
        >
          {APPOINTMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {t(`appointments.status.${s}`)}
            </option>
          ))}
        </FormField>

        {/* Notes */}
        <TextareaWrapper>
          <TextareaLabel>{t("appointments.form.notes")}</TextareaLabel>
          <Textarea
            placeholder={t("appointments.form.notesPlaceholder")}
            $hasError={!!errors.notes}
            {...register("notes")}
          />
          {errors.notes && <ErrorText>{errors.notes.message}</ErrorText>}
        </TextareaWrapper>
      </Section>

      <Footer>
        <CustomButton
          type="button"
          variant="outline"
          size="md"
          fullWidth={false}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {t("appointments.form.cancel")}
        </CustomButton>
        <CustomButton
          type="submit"
          variant="primary"
          size="md"
          fullWidth={false}
          loading={isSubmitting}
          loadingText={
            isEditing
              ? t("appointments.form.saving")
              : t("appointments.form.creating")
          }
        >
          {isEditing
            ? t("appointments.form.save")
            : t("appointments.form.create")}
        </CustomButton>
      </Footer>
    </Form>
  );
}

export default AppointmentForm;
