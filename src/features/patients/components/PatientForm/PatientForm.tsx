import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import {
  patientSchema,
  type PatientFormData,
} from "../../schemas/patient.schema";

import type { Patient } from "../../../../types/patient.types";
import FormField from "../../../../components/FormField/FormField";
import TagInput from "../../../../components/TagInput/TagInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  Form,
  Section,
  SectionTitle,
  Row,
  Footer,
  ErrorBanner,
} from "./PatientForm.styles";
import RadioGroup from "../../../../components/RadioGroup/RadioGroup";
import { BLOOD_TYPES } from "../../../../config/constants/medicalConstants";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import { toTitleCase } from "../../../../utils/strings";
import {
  useCreatePatientMutation,
  useUpdatePatientMutation,
} from "../../../../redux/api/patientApi";

interface PatientFormProps {
  patient?: Patient;
  onSuccess: () => void;
  onCancel: () => void;
}

function PatientForm({ patient, onSuccess, onCancel }: PatientFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);
  const isEditing = !!patient;

  const [createPatient, { isLoading: isCreating }] = useCreatePatientMutation();
  const [updatePatient, { isLoading: isUpdating }] = useUpdatePatientMutation();
  const isSubmitting = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors},
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      fullName: patient?.fullName ?? "",
      email: patient?.email ?? "",
      phone: patient?.phone ?? "",
      dateOfBirth: patient?.dateOfBirth
        ? patient.dateOfBirth.substring(0, 10)
        : "",
      address: patient?.address ?? "",
      bloodType:
        (patient?.bloodType as PatientFormData["bloodType"]) ?? undefined,
      medicalHistory: {
        smoker: patient?.medicalHistory.smoker ?? false,
        pregnant: patient?.medicalHistory.pregnant ?? false,
        allergies: patient?.medicalHistory.allergies ?? [],
        medications: patient?.medicalHistory.medications ?? [],
        chronicDiseases: patient?.medicalHistory.chronicDiseases ?? [],
      },
    },
  });

  const onSubmit = async (data: PatientFormData) => {
    setServerError(null);
    const payload: PatientFormData = {
      ...data,
      fullName: toTitleCase(data.fullName),
    };

    try {
      if (isEditing) {
        await updatePatient({ id: patient.id, payload }).unwrap();
      } else {
        await createPatient(payload).unwrap();
      }
      onSuccess();
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {serverError && <ErrorBanner>{serverError}</ErrorBanner>}

      {/* Personal Information */}
      <Section>
        <SectionTitle>{t("form.personalInfo")}</SectionTitle>

        <Row>
          <FormField
            label={t("form.fullName")}
            placeholder="John Doe"
            error={errors.fullName?.message}
            {...register("fullName")}
          />
          <FormField
            label={t("form.dateOfBirth")}
            type="date"
            error={errors.dateOfBirth?.message}
            {...register("dateOfBirth")}
          />
        </Row>

        <Row>
          <FormField
            label={t("form.email")}
            type="email"
            placeholder="john@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <FormField
            label={t("form.phone")}
            type="tel"
            placeholder="+1 234 567 8900"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </Row>

        <FormField
          label={t("form.address")}
          placeholder="123 Main St, City, State"
          error={errors.address?.message}
          {...register("address")}
        />

        <FormField
          as="select"
          label={t("form.bloodType")}
          error={errors.bloodType?.message}
          {...register("bloodType")}
        >
          <option value="">{t("form.selectBloodType")}</option>
          {BLOOD_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </FormField>
      </Section>

      {/* Medical History */}
      <Section>
        <SectionTitle>{t("form.medicalHistory")}</SectionTitle>

        <Row>
          {/* Smoker */}
          <Controller
            name="medicalHistory.smoker"
            control={control}
            render={({ field }) => (
              <RadioGroup
                label={t("form.smoker")}
                name="smoker"
                value={field.value}
                onChange={field.onChange}
                options={[
                  { label: t("form.yes"), value: true },
                  { label: t("form.no"), value: false },
                ]}
              />
            )}
          />

          {/* Pregnant */}
          <Controller
            name="medicalHistory.pregnant"
            control={control}
            render={({ field }) => (
              <RadioGroup
                label={t("form.pregnant")}
                name="pregnant"
                value={field.value}
                onChange={field.onChange}
                options={[
                  { label: t("form.yes"), value: true },
                  { label: t("form.no"), value: false },
                ]}
              />
            )}
          />
        </Row>

        {/* Allergies */}
        <Controller
          name="medicalHistory.allergies"
          control={control}
          render={({ field }) => (
            <TagInput
              label={t("form.allergies")}
              value={field.value}
              onChange={field.onChange}
              placeholder={t("form.tagPlaceholder")}
              hint={t("form.tagHint")}
            />
          )}
        />

        {/* Medications */}
        <Controller
          name="medicalHistory.medications"
          control={control}
          render={({ field }) => (
            <TagInput
              label={t("form.medications")}
              value={field.value}
              onChange={field.onChange}
              placeholder={t("form.tagPlaceholder")}
              hint={t("form.tagHint")}
            />
          )}
        />

        {/* Chronic Diseases */}
        <Controller
          name="medicalHistory.chronicDiseases"
          control={control}
          render={({ field }) => (
            <TagInput
              label={t("form.chronicDiseases")}
              value={field.value}
              onChange={field.onChange}
              placeholder={t("form.tagPlaceholder")}
              hint={t("form.tagHint")}
            />
          )}
        />
      </Section>

      {/* Footer */}
      <Footer>
        <CustomButton
          type="button"
          variant="outline"
          size="md"
          fullWidth={false}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {t("form.cancel")}
        </CustomButton>
        <CustomButton
          type="submit"
          variant="primary"
          size="md"
          fullWidth={false}
          loading={isSubmitting}
          loadingText={isEditing ? t("form.saving") : t("form.creating")}
        >
          {isEditing ? t("form.save") : t("form.create")}
        </CustomButton>
      </Footer>
    </Form>
  );
}

export default PatientForm;
