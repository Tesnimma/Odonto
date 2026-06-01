import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../../../context/AuthContext";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import CustomInput from "../../../../components/CustomInput/CustomInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import PlanSelector from "../../../billing/components/PlanSelector/PlanSelector";
import {
  ErrorMessage,
  EyeIcon,
  FormEl,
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
import {
  Row,
  FormCard,
  SectionTitle,
  PlanSection,
  BackButton,
} from "./Register.styles";
import { ROUTES } from "../../../../config/constants/routes";
import { toTitleCase } from "../../../../utils/strings";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/register.schema";

type Step = 1 | 2;

function Register() {
  const [serverError, setServerError] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState<Step>(1);

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      password_confirmation: "",
      plan: "monthly",
    },
  });

  const handleContinue = async () => {
    // Validate the account fields before advancing to the plan step.
    const valid = await trigger([
      "firstName",
      "lastName",
      "email",
      "password",
      "password_confirmation",
    ]);
    if (valid) {
      setServerError("");
      setStep(2);
    }
  };

  const onSubmit = async (data: RegisterFormData) => {
    setServerError("");
    try {
      // Plan selection is presentational only and is not sent to the backend.
      await registerUser({
        firstName: toTitleCase(data.firstName),
        lastName: toTitleCase(data.lastName),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        password_confirmation: data.password_confirmation,
        role: "dentist",
      });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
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

            {step === 1 && (
              <>
                <Row>
                  <CustomInput
                    label={t("register.firstName")}
                    error={
                      errors.firstName && t(errors.firstName.message ?? "")
                    }
                    {...register("firstName")}
                  />
                  <CustomInput
                    label={t("register.lastName")}
                    error={errors.lastName && t(errors.lastName.message ?? "")}
                    {...register("lastName")}
                  />
                </Row>

                <CustomInput
                  label={t("register.email")}
                  type="email"
                  error={errors.email && t(errors.email.message ?? "")}
                  {...register("email")}
                />

                <CustomInput
                  label={t("register.password")}
                  type={showPassword ? "text" : "password"}
                  error={errors.password && t(errors.password.message ?? "")}
                  suffix={
                    <EyeIcon onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                    </EyeIcon>
                  }
                  {...register("password")}
                />

                <CustomInput
                  label={t("register.confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  error={
                    errors.password_confirmation &&
                    t(errors.password_confirmation.message ?? "")
                  }
                  suffix={
                    <EyeIcon
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <AiFillEyeInvisible />
                      ) : (
                        <AiFillEye />
                      )}
                    </EyeIcon>
                  }
                  {...register("password_confirmation")}
                />

                <CustomButton type="button" onClick={handleContinue}>
                  {t("register.continueToPayment")}
                </CustomButton>
              </>
            )}

            {step === 2 && (
              <>
                <PlanSection>
                  <SectionTitle>{t("register.planSectionTitle")}</SectionTitle>
                  <Controller
                    name="plan"
                    control={control}
                    render={({ field }) => (
                      <PlanSelector
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </PlanSection>

                <CustomButton
                  type="submit"
                  loading={isSubmitting}
                  loadingText={t("register.creating")}
                >
                  {t("register.submit")}
                </CustomButton>

                <BackButton type="button" onClick={() => setStep(1)}>
                  {t("register.back")}
                </BackButton>
              </>
            )}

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
