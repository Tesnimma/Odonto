import { useState } from "react";
import { Link } from "react-router-dom";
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
  SectionHint,
  PaymentSection,
  TextButton,
} from "./Register.styles";
import { ROUTES } from "../../../../config/constants/routes";
import { toTitleCase } from "../../../../utils/strings";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/register.schema";

function Register() {
  const [serverError, setServerError] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const { register: registerUser } = useAuth();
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
    },
  });

  const handleContinueToPayment = async () => {
    const valid = await trigger([
      "firstName",
      "lastName",
      "email",
      "password",
      "password_confirmation",
    ]);
    if (valid) setShowPayment(true);
  };

  const onSubmit = async (data: RegisterFormData) => {
    setServerError("");
    try {
      const { url } = await registerUser({
        firstName: toTitleCase(data.firstName),
        lastName: toTitleCase(data.lastName),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        password_confirmation: data.password_confirmation,
        plan: data.plan,
      });
      // Hand off to the Konnect hosted checkout — no session is created yet.
      window.location.assign(url);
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

            {!showPayment && (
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

                <TextButton type="button" onClick={handleContinueToPayment}>
                  {t("register.continueToPayment")}
                </TextButton>
              </>
            )}

            {showPayment && (
              <PaymentSection>
                <div>
                  <SectionTitle>
                    {t("register.paymentSectionTitle")}
                  </SectionTitle>
                  <SectionHint>{t("register.paymentSectionHint")}</SectionHint>
                </div>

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
                {errors.plan && (
                  <ErrorMessage>{t(errors.plan.message ?? "")}</ErrorMessage>
                )}

                <CustomButton
                  type="submit"
                  loading={isSubmitting}
                  loadingText={t("register.redirecting")}
                >
                  {t("register.submitPayment")}
                </CustomButton>

                <TextButton
                  type="button"
                  onClick={() => setShowPayment(false)}
                >
                  {t("register.backToDetails")}
                </TextButton>
              </PaymentSection>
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
