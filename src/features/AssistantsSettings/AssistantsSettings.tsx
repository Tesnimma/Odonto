import { useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Trash2, UserRoundPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { Assistant } from "../../types/assistant.types";

import { useAuth } from "../../context/AuthContext";
import {
  useListAssistantsQuery,
  useDeleteAssistantMutation,
  useCreateAssistantMutation,
  useUpdateAssistantMutation,
} from "../../redux/api/authApi";
import {
  ActionIconButton,
  AssistantActions,
  AssistantCard,
  AssistantEmail,
  AssistantInfo,
  AssistantList,
  AssistantName,
  AssistantsStack,
  EmptyState,
  FieldHint,
  FormEl,
  FormGrid,
  FullRow,
  HeaderRow,
  LockedState,
  ModalActions,
  PasswordToggle,
  StatusText,
  Title,
} from "./AssistantsSettings.styles";
import CustomButton from "../../components/CustomButton/CustomButton";
import CustomInput from "../../components/CustomInput/CustomInput";
import Modal from "../../components/Modal/Modal";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";

type AssistantFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

function AssistantsSettings() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const { data: assistants = [], isLoading } = useListAssistantsQuery(
    undefined,
    { skip: user?.role === "assistant" },
  );
  const [createAssistant] = useCreateAssistantMutation();
  const [deleteAssistant] = useDeleteAssistantMutation();
  const [updateAssistant] = useUpdateAssistantMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingAssistant, setEditingAssistant] = useState<Assistant | null>(
    null,
  );
  const [assistantToDelete, setAssistantToDelete] = useState<Assistant | null>(
    null,
  );
  const [status, setStatus] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AssistantFormData>({
    defaultValues: { firstName: "", lastName: "", email: "", password: "" },
  });

  const handleAddAssistant = () => {
    setStatus(null);
    setEditingAssistant(null);
    setShowPassword(false);
    reset({ firstName: "", lastName: "", email: "", password: "" });
    setIsModalOpen(true);
  };

  const handleEditAssistant = (assistant: Assistant) => {
    setStatus(null);
    setEditingAssistant(assistant);
    setShowPassword(false);
    reset({
      firstName: assistant.firstName,
      lastName: assistant.lastName,
      email: assistant.email,
      password: "",
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: AssistantFormData) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    const trimmedFirstName = capitalizeFirstLetter(data.firstName.trim());
    const trimmedLastName = capitalizeFirstLetter(data.lastName.trim());
    const trimmedPassword = data.password.trim();

    const emailInUse = assistants.some(
      (a) =>
        a.email.toLowerCase() === normalizedEmail &&
        a.id !== editingAssistant?.id,
    );

    if (emailInUse) {
      setError("email", {
        type: "validate",
        message: t("settings.assistants.emailTaken"),
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingAssistant) {
        await updateAssistant({
          id: editingAssistant.id,
          firstName: trimmedFirstName,
          lastName: trimmedLastName,
          email: normalizedEmail,
          ...(trimmedPassword && {
            password: trimmedPassword,
            password_confirmation: trimmedPassword,
          }),
        }).unwrap();
        setStatus({
          tone: "success",
          message: t("settings.assistants.updated"),
        });
      } else {
        await createAssistant({
          firstName: trimmedFirstName,
          lastName: trimmedLastName,
          email: normalizedEmail,
          password: trimmedPassword,
        }).unwrap();
        setStatus({ tone: "success", message: t("settings.assistants.added") });
      }
      setIsModalOpen(false);
    } catch (error: any) {
      setStatus({
        tone: "error",
        message:
          error?.data?.message ||
          error?.message ||
          t("settings.assistants.createFailed"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAssistant = async () => {
    if (!assistantToDelete) return;
    try {
      await deleteAssistant(assistantToDelete.id).unwrap();
      setStatus({ tone: "success", message: t("settings.assistants.deleted") });
    } catch {
      setStatus({
        tone: "error",
        message: t("settings.assistants.deleteFailed"),
      });
    } finally {
      setAssistantToDelete(null);
    }
  };

  if (user?.role === "assistant") {
    return <LockedState>{t("settings.assistants.dentistOnly")}</LockedState>;
  }

  return (
    <AssistantsStack>
      <HeaderRow>
        <Title>{t("settings.assistants.manageTitle")}</Title>
        <CustomButton
          type="button"
          fullWidth={false}
          onClick={handleAddAssistant}
        >
          <Plus size={16} />
          {t("settings.assistants.add")}
        </CustomButton>
      </HeaderRow>

      {isLoading ? null : assistants.length > 0 ? (
        <AssistantList>
          {assistants.map((assistant) => (
            <AssistantCard key={assistant.id}>
              <AssistantInfo>
                <AssistantName>
                  {assistant.firstName} {assistant.lastName}
                </AssistantName>
                <AssistantEmail>{assistant.email}</AssistantEmail>
              </AssistantInfo>
              <AssistantActions>
                <ActionIconButton
                  type="button"
                  aria-label={t("settings.assistants.editAssistant", {
                    name: `${assistant.firstName} ${assistant.lastName}`,
                  })}
                  onClick={() => handleEditAssistant(assistant)}
                >
                  <Pencil size={14} />
                </ActionIconButton>
                <ActionIconButton
                  type="button"
                  $danger
                  aria-label={t("settings.assistants.removeAssistant", {
                    name: `${assistant.firstName} ${assistant.lastName}`,
                  })}
                  onClick={() => setAssistantToDelete(assistant)}
                >
                  <Trash2 size={14} />
                </ActionIconButton>
              </AssistantActions>
            </AssistantCard>
          ))}
        </AssistantList>
      ) : (
        <EmptyState>{t("settings.assistants.empty")}</EmptyState>
      )}

      <Modal
        title={t(
          editingAssistant
            ? "settings.assistants.editModalTitle"
            : "settings.assistants.addModalTitle",
        )}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setStatus(null);
        }}
      >
        <FormEl onSubmit={handleSubmit(onSubmit)}>
          <FormGrid>
            <CustomInput
              label={t("settings.assistants.firstName")}
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register("firstName", {
                required: t("validation.firstNameRequired"),
              })}
            />
            <CustomInput
              label={t("settings.assistants.lastName")}
              autoComplete="family-name"
              error={errors.lastName?.message}
              {...register("lastName", {
                required: t("validation.lastNameRequired"),
              })}
            />
            <FullRow>
              <CustomInput
                label={t("settings.assistants.email")}
                type="email"
                autoComplete="email"
                error={errors.email?.message}
                {...register("email", {
                  required: t("validation.emailRequired"),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: t("validation.emailInvalid"),
                  },
                })}
              />
            </FullRow>
            <FullRow>
              <CustomInput
                label={t("settings.assistants.password")}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                error={errors.password?.message}
                suffix={
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={t("settings.assistants.togglePassword")}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </PasswordToggle>
                }
                {...register("password", {
                  validate: (value) => {
                    const trimmed = value.trim();
                    if (!editingAssistant && !trimmed)
                      return t("validation.passwordRequired");
                    if (trimmed && trimmed.length < 8)
                      return t("validation.passwordMinLength");
                    return true;
                  },
                })}
              />
            </FullRow>
          </FormGrid>

          {editingAssistant && (
            <FieldHint>{t("settings.assistants.passwordEditHint")}</FieldHint>
          )}
          {status && (
            <StatusText $tone={status.tone}>{status.message}</StatusText>
          )}

          <ModalActions>
            <CustomButton
              type="button"
              variant="outline"
              fullWidth={false}
              onClick={() => {
                setIsModalOpen(false);
                setStatus(null);
              }}
            >
              {t("settings.assistants.cancel")}
            </CustomButton>
            <CustomButton
              type="submit"
              fullWidth={false}
              disabled={isSubmitting}
              loading={isSubmitting}
              loadingText={t("settings.assistants.creating")}
            >
              <UserRoundPlus size={16} />
              {t(
                editingAssistant
                  ? "settings.assistants.save"
                  : "settings.assistants.create",
              )}
            </CustomButton>
          </ModalActions>
        </FormEl>
      </Modal>

      <ConfirmModal
        isOpen={!!assistantToDelete}
        title={t("settings.assistants.deleteTitle")}
        message={t("settings.assistants.deleteMessage", {
          name: assistantToDelete
            ? `${assistantToDelete.firstName} ${assistantToDelete.lastName}`
            : "",
        })}
        confirmText={t("settings.assistants.deleteConfirm")}
        cancelText={t("settings.assistants.cancel")}
        onConfirm={handleDeleteAssistant}
        onCancel={() => setAssistantToDelete(null)}
      />
    </AssistantsStack>
  );
}

export default AssistantsSettings;
