import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useAuth } from "../../../../context/AuthContext";
import type {
  AssistantRegistrationData,
  RegisterData,
} from "../../../../types/auth.types";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import CustomInput from "../../../../components/CustomInput/CustomInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import RadioGroup from "../../../../components/RadioGroup/RadioGroup";
import {
  ErrorMessage,
  EyeIcon,
  FormEl,
  InputGroup,
  LinkText,
} from "../../../../components/Form.styles";
import AuthBrandPanel from "../AuthLayout/AuthBrandPanel";
import {
  PageWrapper,
  FormPanel,
  FormHeader,
  FormTitle,
  FormSubtitle,
} from "../AuthLayout/AuthLayout.styles";
import { AssistantTitle, Row, FormCard } from "./Register.styles";
import { ROUTES } from "../../../../config/constants/routes";
import { toTitleCase } from "../../../../utils/strings";

type RegisterFormData = RegisterData & {
  hasAssistant: boolean;
};

const normalizeAssistant = (
  assistant: AssistantRegistrationData,
): AssistantRegistrationData => ({
  firstName: toTitleCase(assistant.firstName),
  lastName: toTitleCase(assistant.lastName),
  email: assistant.email.trim().toLowerCase(),
  password: assistant.password,
});

function Register() {
  const [serverError, setServerError] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showAssistantPassword, setShowAssistantPassword] = useState(false);

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      password_confirmation: "",
      role: "dentist",
      hasAssistant: false,
      assistant: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      },
    },
  });

  const hasAssistant = watch("hasAssistant");
  const password = watch("password");

  const onSubmit = async (data: RegisterFormData) => {
    setServerError("");
    try {
      const normalizedAssistant =
        data.hasAssistant && data.assistant
          ? normalizeAssistant(data.assistant)
          : undefined;

      const payload: RegisterData = {
        firstName: toTitleCase(data.firstName),
        lastName: toTitleCase(data.lastName),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        password_confirmation: data.password_confirmation,
        role: data.role,
        ...(normalizedAssistant && { assistant: normalizedAssistant }),
      };

      await registerUser(payload);

      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      setServerError(
        err.response?.data?.message || t("register.registrationFailed"),
      );
    }
  };

  return (
    <PageWrapper>
      <AuthBrandPanel />

      <FormPanel>
        <FormCard>
          <FormHeader>
            <FormTitle>{t("register.title")}</FormTitle>
            <FormSubtitle>{t("register.subtitle")}</FormSubtitle>
          </FormHeader>

          <FormEl onSubmit={handleSubmit(onSubmit)}>
            {serverError && <ErrorMessage>{serverError}</ErrorMessage>}

            <Row>
              <CustomInput
                label={t("register.firstName")}
                error={errors.firstName?.message}
                {...register("firstName", {
                  required: t("validation.firstNameRequired"),
                })}
              />
              <CustomInput
                label={t("register.lastName")}
                error={errors.lastName?.message}
                {...register("lastName", {
                  required: t("validation.lastNameRequired"),
                })}
              />
            </Row>

            <CustomInput
              label={t("register.email")}
              type="email"
              error={errors.email?.message}
              {...register("email", {
                required: t("validation.emailRequired"),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("validation.emailInvalid"),
                },
              })}
            />

            <CustomInput
              label={t("register.password")}
              type={showPassword ? "text" : "password"}
              error={errors.password?.message}
              suffix={
                <EyeIcon onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                </EyeIcon>
              }
              {...register("password", {
                required: t("validation.passwordRequired"),
                minLength: {
                  value: 8,
                  message: t("validation.passwordMinLength"),
                },
              })}
            />

            <CustomInput
              label={t("register.confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              error={errors.password_confirmation?.message}
              suffix={
                <EyeIcon
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                </EyeIcon>
              }
              {...register("password_confirmation", {
                required: t("validation.confirmPasswordRequired"),
                validate: (value) =>
                  value === password || t("register.passwordsMismatch"),
              })}
            />

            <InputGroup>
              <Controller
                name="hasAssistant"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    label={t("register.assistantQuestion")}
                    name="hasAssistant"
                    value={field.value}
                    onChange={(val) => field.onChange(Boolean(val))}
                    required
                    options={[
                      { label: t("register.yes"), value: true },
                      { label: t("register.no"), value: false },
                    ]}
                  />
                )}
              />
            </InputGroup>

            {hasAssistant && (
              <>
                <AssistantTitle>{t("register.assistantInfo")}</AssistantTitle>
                <Row>
                  <CustomInput
                    label={t("register.assistantFirstName")}
                    error={errors.assistant?.firstName?.message}
                    {...register("assistant.firstName", {
                      required: t("validation.firstNameRequired"),
                    })}
                  />
                  <CustomInput
                    label={t("register.assistantLastName")}
                    error={errors.assistant?.lastName?.message}
                    {...register("assistant.lastName", {
                      required: t("validation.lastNameRequired"),
                    })}
                  />
                </Row>

                <CustomInput
                  label={t("register.assistantEmail")}
                  type="email"
                  error={errors.assistant?.email?.message}
                  {...register("assistant.email", {
                    required: t("validation.emailRequired"),
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t("validation.emailInvalid"),
                    },
                  })}
                />

                <CustomInput
                  label={t("register.assistantPassword")}
                  type={showAssistantPassword ? "text" : "password"}
                  error={errors.assistant?.password?.message}
                  suffix={
                    <EyeIcon
                      onClick={() =>
                        setShowAssistantPassword(!showAssistantPassword)
                      }
                    >
                      {showAssistantPassword ? (
                        <AiFillEyeInvisible />
                      ) : (
                        <AiFillEye />
                      )}
                    </EyeIcon>
                  }
                  {...register("assistant.password", {
                    required: t("validation.passwordRequired"),
                    minLength: {
                      value: 8,
                      message: t("validation.passwordMinLength"),
                    },
                  })}
                />
              </>
            )}

            <CustomButton
              type="submit"
              loading={isSubmitting}
              loadingText={t("register.creating")}
            >
              {t("register.submit")}
            </CustomButton>

            <LinkText>
              {t("register.haveAccount")}{" "}
              <Link to={ROUTES.LOGIN}>{t("register.login")}</Link>
            </LinkText>
          </FormEl>
        </FormCard>
      </FormPanel>
    </PageWrapper>
  );
}

export default Register;
