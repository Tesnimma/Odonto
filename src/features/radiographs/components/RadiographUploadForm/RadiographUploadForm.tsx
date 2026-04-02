import { useState, useRef, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Upload, X } from "lucide-react";
import {
  createRadiographSchema,
  type RadiographUploadFormData,
} from "../../schemas/radiograph.schema";
import { useUploadRadiographMutation } from "../../../../redux/api/radiographApi";
import { RADIOGRAPH_IMAGE_TYPES } from "../../../../config/enums/radiograph.enum";
import FormField from "../../../../components/FormField/FormField";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import PatientSearchInput from "../../../appointments/components/PatientSearchInput/PatientSearchInput";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import { encodeRadiographPayload } from "../../../../utils/helpers/encodePayload";
import {
  Form,
  DropZone,
  DropZoneIcon,
  DropZoneText,
  DropZoneHint,
  FilePreview,
  PreviewImage,
  FileName,
  FileSize,
  RemoveFile,
  ErrorText,
  TextareaWrapper,
  TextareaLabel,
  Textarea,
  Footer,
  ErrorBanner,
} from "./RadiographUploadForm.styles";

interface RadiographUploadFormProps {
  defaultPatientId?: number;
  defaultPatientName?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function RadiographUploadForm({
  defaultPatientId,
  defaultPatientName,
  onSuccess,
  onCancel,
}: RadiographUploadFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadRadiograph] = useUploadRadiographMutation();

  const schema = createRadiographSchema({
    patientRequired: t("radiographs.validation.patientRequired"),
    imageRequired: t("radiographs.validation.imageRequired"),
    imageType: t("radiographs.validation.imageType"),
    imageSize: t("radiographs.validation.imageSize"),
    notesMaxLength: t("radiographs.validation.notesMaxLength"),
    imageTypeRequired: t("radiographs.validation.imageTypeRequired"),
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RadiographUploadFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      patient_id: defaultPatientId ?? (undefined as unknown as number),
      imageType: undefined,
      notes: "",
    },
  });

  const imageFile = watch("image");

  const handleFile = useCallback(
    (file: File) => {
      setValue("image", file, { shouldValidate: true });
      setPreview(URL.createObjectURL(file));
    },
    [setValue],
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () => {
    setValue("image", undefined as unknown as File, { shouldValidate: false });
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (data: RadiographUploadFormData) => {
    setServerError(null);
    try {
      const payload = encodeRadiographPayload({
        patientId: data.patient_id,
        image: data.image,
        imageType: data.imageType,
        notes: data.notes || undefined,
      });

      await uploadRadiograph(payload).unwrap();
      onSuccess();
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {serverError && <ErrorBanner>{serverError}</ErrorBanner>}

      {/* Patient */}
      <Controller
        name="patient_id"
        control={control}
        render={({ field }) => (
          <PatientSearchInput
            label={t("radiographs.form.patient")}
            value={field.value ?? null}
            onChange={(id) => field.onChange(id)}
            error={errors.patient_id?.message}
            placeholder={t("radiographs.form.searchPatient")}
            defaultName={defaultPatientName}
          />
        )}
      />

      {/* Image Type */}
      <FormField
        as="select"
        label={t("radiographs.form.imageType")}
        error={errors.imageType?.message}
        {...register("imageType")}
      >
        <option value="">{t("radiographs.form.selectImageType")}</option>
        {RADIOGRAPH_IMAGE_TYPES.map((type) => (
          <option key={type} value={type}>
            {t(`radiographs.imageType.${type}`)}
          </option>
        ))}
      </FormField>

      {/* Drop Zone */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          style={{ display: "none" }}
          onChange={handleFileInput}
        />
        <DropZone
          $isDragging={isDragging}
          $hasError={!!errors.image}
          $hasFile={!!imageFile}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !imageFile && fileInputRef.current?.click()}
        >
          {imageFile && preview ? (
            <FilePreview>
              <PreviewImage src={preview} alt="preview" />
              <div>
                <FileName>{imageFile.name}</FileName>
                <br />
                <FileSize>{formatBytes(imageFile.size)}</FileSize>
              </div>
              <RemoveFile
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile();
                }}
              >
                <X size={16} />
              </RemoveFile>
            </FilePreview>
          ) : (
            <>
              <DropZoneIcon>
                <Upload size={32} />
              </DropZoneIcon>
              <DropZoneText>
                {t("radiographs.form.dropZoneText")}{" "}
                <span>{t("radiographs.form.dropZoneBrowse")}</span>
              </DropZoneText>
              <DropZoneHint>{t("radiographs.form.dropZoneHint")}</DropZoneHint>
            </>
          )}
        </DropZone>
        {errors.image && <ErrorText>{errors.image.message}</ErrorText>}
      </div>

      {/* Notes */}
      <TextareaWrapper>
        <TextareaLabel>{t("radiographs.form.notes")}</TextareaLabel>
        <Textarea
          placeholder={t("radiographs.form.notesPlaceholder")}
          $hasError={!!errors.notes}
          {...register("notes")}
        />
        {errors.notes && <ErrorText>{errors.notes.message}</ErrorText>}
      </TextareaWrapper>

      <Footer>
        <CustomButton
          type="button"
          variant="outline"
          size="md"
          fullWidth={false}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {t("radiographs.form.cancel")}
        </CustomButton>
        <CustomButton
          type="submit"
          variant="primary"
          size="md"
          fullWidth={false}
          loading={isSubmitting}
          loadingText={t("radiographs.form.uploading")}
        >
          {t("radiographs.form.upload")}
        </CustomButton>
      </Footer>
    </Form>
  );
}

export default RadiographUploadForm;
