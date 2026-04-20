import { useEffect, useState } from "react";
import { Eye, EyeOff, KeyRound, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import CustomButton from "../CustomButton/CustomButton";
import CustomInput from "../CustomInput/CustomInput";
import { useAuth } from "../../context/AuthContext";
import {
  useChangePasswordMutation,
  useUpdateProfileMutation,
} from "../../redux/api/authApi";
import { getErrorMessage } from "../../utils/helpers/errorHandler";
import {
  ActionsRow,
  FormEl,
  FullRow,
  PasswordToggle,
  ProfileGrid,
  ProfileStack,
  SectionCard,
  SectionHint,
  SectionTitle,
  StatusText,
} from "./ProfileSettings.styles";

type ProfileFormData = {
  firstName: string;
  lastName: string;
  email: string;
};

type PasswordFormData = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

function ProfileSettings() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileStatus, setProfileStatus] = useState<"success" | null>(null);
  const [passwordStatus, setPasswordStatus] = useState<"success" | null>(null);
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [updateProfile] = useUpdateProfileMutation();
  const [changePassword] = useChangePasswordMutation();

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: {
      errors: profileErrors,
      isSubmitting: isSavingProfile,
      isDirty: isProfileDirty,
    },
  } = useForm<ProfileFormData>({
    defaultValues: {
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
      email: user?.email ?? "",
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    watch,
    formState: {
      errors: passwordErrors,
      isSubmitting: isUpdatingPassword,
      isDirty: isPasswordDirty,
    },
  } = useForm<PasswordFormData>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const newPassword = watch("newPassword");

  useEffect(() => {
    resetProfileForm({
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
      email: user?.email ?? "",
    });
  }, [user, resetProfileForm]);

  useEffect(() => {
    if (isProfileDirty) {
      setProfileStatus(null);
      setProfileError("");
    }
  }, [isProfileDirty]);

  useEffect(() => {
    if (isPasswordDirty) {
      setPasswordStatus(null);
      setPasswordError("");
    }
  }, [isPasswordDirty]);

  const onSubmitProfile = async (data: ProfileFormData) => {
    setProfileError("");
    setProfileStatus(null);

    try {
      await updateProfile(data).unwrap();
      resetProfileForm(data);
      setProfileStatus("success");
    } catch (error) {
      setProfileError(t(getErrorMessage(error)));
    }
  };

  const onSubmitPassword = async (data: PasswordFormData) => {
    setPasswordError("");
    setPasswordStatus(null);

    try {
      await changePassword(data).unwrap();
      resetPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      setPasswordStatus("success");
    } catch (error) {
      setPasswordError(t(getErrorMessage(error)));
    }
  };

  return (
    <ProfileStack>
      <SectionCard>
        <SectionTitle>{t("settings.profile.title")}</SectionTitle>
        <FormEl onSubmit={handleProfileSubmit(onSubmitProfile)}>
          <ProfileGrid>
            <CustomInput
              label={t("settings.profile.firstName")}
              error={profileErrors.firstName?.message}
              autoComplete="given-name"
              {...registerProfile("firstName", {
                required: t("validation.firstNameRequired"),
              })}
            />
            <CustomInput
              label={t("settings.profile.lastName")}
              error={profileErrors.lastName?.message}
              autoComplete="family-name"
              {...registerProfile("lastName", {
                required: t("validation.lastNameRequired"),
              })}
            />
            <FullRow>
              <CustomInput
                label={t("settings.profile.email")}
                type="email"
                autoComplete="email"
                error={profileErrors.email?.message}
                {...registerProfile("email", {
                  required: t("validation.emailRequired"),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: t("validation.emailInvalid"),
                  },
                })}
              />
            </FullRow>
          </ProfileGrid>

          {profileError && <StatusText $tone="error">{profileError}</StatusText>}
          {profileStatus === "success" && (
            <StatusText $tone="success">{t("settings.profile.profileSaved")}</StatusText>
          )}

          <ActionsRow>
            <CustomButton
              type="submit"
              fullWidth={false}
              loading={isSavingProfile}
              loadingText={t("settings.profile.saving")}
              disabled={!isProfileDirty}
            >
              <Save size={16} />
              {t("settings.profile.save")}
            </CustomButton>
          </ActionsRow>
        </FormEl>
      </SectionCard>

      <SectionCard>
        <SectionTitle>{t("settings.profile.passwordTitle")}</SectionTitle>
        <SectionHint>{t("settings.profile.passwordHint")}</SectionHint>

        <FormEl onSubmit={handlePasswordSubmit(onSubmitPassword)}>
          <CustomInput
            label={t("settings.profile.currentPassword")}
            type={showCurrentPassword ? "text" : "password"}
            autoComplete="current-password"
            error={passwordErrors.currentPassword?.message}
            suffix={
              <PasswordToggle
                type="button"
                onClick={() => setShowCurrentPassword((value) => !value)}
                aria-label={t("settings.profile.toggleCurrentPassword")}
              >
                {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </PasswordToggle>
            }
            {...registerPassword("currentPassword", {
              required: t("validation.passwordRequired"),
            })}
          />

          <CustomInput
            label={t("settings.profile.newPassword")}
            type={showNewPassword ? "text" : "password"}
            autoComplete="new-password"
            error={passwordErrors.newPassword?.message}
            suffix={
              <PasswordToggle
                type="button"
                onClick={() => setShowNewPassword((value) => !value)}
                aria-label={t("settings.profile.toggleNewPassword")}
              >
                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </PasswordToggle>
            }
            {...registerPassword("newPassword", {
              required: t("validation.passwordRequired"),
              minLength: {
                value: 8,
                message: t("validation.passwordMinLength"),
              },
            })}
          />

          <CustomInput
            label={t("settings.profile.confirmNewPassword")}
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            error={passwordErrors.confirmNewPassword?.message}
            suffix={
              <PasswordToggle
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                aria-label={t("settings.profile.toggleConfirmPassword")}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </PasswordToggle>
            }
            {...registerPassword("confirmNewPassword", {
              required: t("validation.confirmPasswordRequired"),
              validate: (value) =>
                value === newPassword || t("validation.passwordsMustMatch"),
            })}
          />

          {passwordError && <StatusText $tone="error">{passwordError}</StatusText>}
          {passwordStatus === "success" && (
            <StatusText $tone="success">{t("settings.profile.passwordUpdated")}</StatusText>
          )}

          <ActionsRow>
            <CustomButton
              type="submit"
              fullWidth={false}
              loading={isUpdatingPassword}
              loadingText={t("settings.profile.updatingPassword")}
              disabled={!isPasswordDirty}
            >
              <KeyRound size={16} />
              {t("settings.profile.updatePassword")}
            </CustomButton>
          </ActionsRow>
        </FormEl>
      </SectionCard>
    </ProfileStack>
  );
}

export default ProfileSettings;
