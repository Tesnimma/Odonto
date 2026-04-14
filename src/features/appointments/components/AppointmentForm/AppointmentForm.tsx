import { useEffect, useMemo, useState } from "react";
import { useForm, Controller, type Resolver } from "react-hook-form";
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
import { encodeAppointmentPayload } from "../../../../utils/helpers/encodePayload";
import { useAppSelector } from "../../../../redux/hooks";
import {
  generateAvailabilitySlots,
  getAvailabilityForDate,
  hasValidAvailabilityWindow,
} from "../../../../utils/helpers/availability";

interface AppointmentFormProps {
  appointment?: Appointment;
  onSuccess: () => void;
  onCancel: () => void;
}

function AppointmentForm({
  appointment,
  onSuccess,
  onCancel,
}: AppointmentFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);
  const isEditing = !!appointment;
  const weeklySchedule = useAppSelector(
    (state) => state.availability.weeklySchedule,
  );
  const slotDurationMinutes = useAppSelector(
    (state) => state.availability.slotDurationMinutes,
  );
  const daysOff = useAppSelector((state) => state.availability.daysOff);
  const daysOffSet = useMemo(() => new Set(daysOff), [daysOff]);

  const [createAppointment] = useCreateAppointmentMutation();
  const [updateAppointment] = useUpdateAppointmentMutation();

  const existingDate = appointment?.appointmentDate
    ? appointment.appointmentDate.substring(0, 10)
    : "";
  const existingTime = appointment?.appointmentDate
    ? appointment.appointmentDate.substring(11, 16)
    : "";

  const isDateBookable = useMemo(
    () => (date: string) => {
      if (!date) {
        return true;
      }

      if (appointment && date === existingDate) {
        return true;
      }

      const dayAvailability = getAvailabilityForDate(weeklySchedule, date);
      return (
        dayAvailability.enabled &&
        hasValidAvailabilityWindow(dayAvailability) &&
        !daysOffSet.has(date)
      );
    },
    [appointment, daysOffSet, existingDate, weeklySchedule],
  );

  const [selectedDate, setSelectedDate] = useState(existingDate);

  const { data: appointmentsOnSelectedDate = [] } = useGetAppointmentsByDateQuery(
    selectedDate,
    { skip: !selectedDate },
  );

  const timeSlots = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    if (!isDateBookable(selectedDate)) {
      return [];
    }

    const occupiedTimes = appointmentsOnSelectedDate
      .filter((item) => item.id !== appointment?.id)
      .map((item) => item.appointmentDate.substring(11, 16));

    return generateAvailabilitySlots({
      schedule: weeklySchedule,
      slotDurationMinutes,
      date: selectedDate,
      occupiedTimes,
    });
  }, [
    appointment?.id,
    appointmentsOnSelectedDate,
    selectedDate,
    slotDurationMinutes,
    weeklySchedule,
    isDateBookable,
  ]);

  const displayedTimeSlots = useMemo(() => {
    if (
      appointment &&
      selectedDate === existingDate &&
      existingTime &&
      !timeSlots.some((slot) => slot.time === existingTime)
    ) {
      return [{ time: existingTime, available: true }, ...timeSlots];
    }

    return timeSlots;
  }, [appointment, existingDate, existingTime, selectedDate, timeSlots]);

  const availableTimeValues = useMemo(
    () =>
      new Set(
        displayedTimeSlots
          .filter((slot) => slot.available)
          .map((slot) => slot.time)
          .concat(
            appointment && selectedDate === existingDate && existingTime
              ? [existingTime]
              : [],
          ),
      ),
    [appointment, displayedTimeSlots, existingDate, existingTime, selectedDate],
  );

  const schema = useMemo(
    (): ReturnType<typeof createAppointmentSchema> =>
      createAppointmentSchema({
        messages: {
          patientRequired: t("appointments.validation.patientRequired"),
          dateRequired: t("appointments.validation.dateRequired"),
          unavailableDay: t("appointments.validation.unavailableDay"),
          timeRequired: t("appointments.validation.timeRequired"),
          notesMaxLength: t("appointments.validation.notesMaxLength"),
          unavailableTime: t("appointments.validation.unavailableTime"),
        },
        isDateBookable: (date) => {
          return isDateBookable(date);
        },
        isTimeAvailable: (date, time) => {
          if (!date || !time || !isDateBookable(date)) {
            return true;
          }

          if (
            appointment &&
            date === existingDate &&
            time === existingTime
          ) {
            return true;
          }

          return availableTimeValues.has(time);
        },
      }),
    [
      appointment,
      availableTimeValues,
      existingDate,
      existingTime,
      t,
      isDateBookable,
    ],
  );

  const resolver = useMemo(
    () => zodResolver(schema) as Resolver<AppointmentFormData>,
    [schema],
  );

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver,
    defaultValues: {
      patient_id: appointment?.patientId,
      appointmentDate: existingDate,
      appointmentTime: existingTime,
      status: appointment?.status ?? "pending",
      notes: appointment?.notes ?? "",
    },
  });

  useEffect(() => {
    setSelectedDate(existingDate);
  }, [existingDate]);

  useEffect(() => {
    if (selectedDate && !isDateBookable(selectedDate)) {
      setSelectedDate("");
      setValue("appointmentDate", "", {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValue("appointmentTime", "", {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }, [isDateBookable, selectedDate, setValue]);

  const onSubmit = async (data: AppointmentFormData) => {
    setServerError(null);
    try {
      const appointmentDate = new Date(
        `${data.appointmentDate}T${data.appointmentTime}:00`,
      ).toISOString();

      const appointmentPayload: AppointmentPayload = encodeAppointmentPayload({
        patientId: data.patient_id,
        appointmentDate,
        status: data.status,
        notes: data.notes,
      });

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
    <Form onSubmit={handleSubmit(onSubmit)}>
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
          <Controller
            name="appointmentDate"
            control={control}
            render={({ field }) => (
              <FormField
                label={t("appointments.form.date")}
                type="date"
                error={errors.appointmentDate?.message}
                name={field.name}
                value={field.value ?? ""}
                ref={field.ref}
                onBlur={field.onBlur}
                onChange={(event) => {
                  const nextDate = event.target.value;

                  if (nextDate && !isDateBookable(nextDate)) {
                    return;
                  }

                  field.onChange(nextDate);
                  setSelectedDate(nextDate);

                  if (nextDate !== existingDate) {
                    setValue("appointmentTime", "", {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                  }
                }}
              />
            )}
          />
          <FormField
            as="select"
            label={t("appointments.form.time")}
            error={errors.appointmentTime?.message}
            {...register("appointmentTime")}
          >
            <option value="">{t("appointments.form.selectTime")}</option>

            {selectedDate && displayedTimeSlots.length === 0 && (
              <option disabled>{t("appointments.form.noSlots")}</option>
            )}

            {displayedTimeSlots.map((slot) => (
              <option
                key={slot.time}
                value={slot.time}
                disabled={!slot.available}
              >
                {slot.time}{" "}
                {!slot.available ? `(${t("appointments.form.taken")})` : ""}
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
