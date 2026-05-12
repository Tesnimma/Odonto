import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useAuth } from "../../../../context/AuthContext";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import CustomInput from "../../../../components/CustomInput/CustomInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import {
  FormEl,
  ErrorMessage,
  InputGroup,
  LinkText,
  EyeIcon,
} from "../../../../components/Form.styles";
import AuthBrandPanel from "../AuthLayout/AuthBrandPanel";
import {
  PageWrapper,
  FormPanel,
  FormCard,
  FormHeader,
  FormTitle,
  FormSubtitle,
} from "../AuthLayout/AuthLayout.styles";
import {
  OptionsRow,
  RememberMeWrapper,
  Checkbox,
  ForgotPasswordLink,
} from "./Login.styles";
import { ROUTES } from "../../../../config/constants/routes";

type LoginFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};

function Login() {
  const [serverError, setServerError] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError("");
    setIsLoading(true);
    try {
      await login(data);
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      const msg = getErrorMessage(err);
      setServerError(t(msg));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper>
      <AuthBrandPanel />

      <FormPanel>
        <FormCard>
          <FormHeader>
            <FormTitle>{t("login.title")}</FormTitle>
            <FormSubtitle>{t("login.subtitle")}</FormSubtitle>
          </FormHeader>

          <FormEl onSubmit={handleSubmit(onSubmit)}>
            {serverError && <ErrorMessage>{serverError}</ErrorMessage>}

            <InputGroup>
              <CustomInput
                label={t("login.email")}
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
            </InputGroup>

            <InputGroup>
              <CustomInput
                label={t("login.password")}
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
            </InputGroup>

            <OptionsRow>
              <RememberMeWrapper>
                <Controller
                  name="rememberMe"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      type="checkbox"
                      checked={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
                {t("login.rememberMe")}
              </RememberMeWrapper>

              <ForgotPasswordLink
                onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
              >
                {t("login.forgotPassword")}
              </ForgotPasswordLink>
            </OptionsRow>

            <CustomButton
              type="submit"
              loading={isLoading}
              loadingText={t("login.submitting")}
            >
              {t("login.submit")}
            </CustomButton>

            <LinkText>
              {t("login.noAccount")}{" "}
              <Link to={ROUTES.REGISTER}>{t("login.register")}</Link>
            </LinkText>
          </FormEl>
        </FormCard>
      </FormPanel>
    </PageWrapper>
  );
}

export default Login;
