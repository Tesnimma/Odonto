import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

import CustomInput from "../../../../components/CustomInput/CustomInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  Container,
  Card,
  Header,
  Logo,
  Subtitle,
  FormEl,
  Title,
  ErrorMessage,
  InputGroup,
  LinkText,
  EyeIcon,
  SuccessMessage,
} from "../../../../components/Form.styles";
import api from "../../../../api/axios";
import { ENDPOINTS } from "../../../../config/constants/endpoints";
import { ROUTES } from "../../../../config/constants/routes";

type ResetPasswordFormData = {
  password: string;
  password_confirmation: string;
};

function ResetPassword() {
  const [serverError, setServerError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: ResetPasswordFormData) => {
    setServerError("");
    setSuccess("");

    if (!token || !email) {
      setServerError(t("resetPassword.invalidLink"));
      return;
    }

    try {
      await api.post(ENDPOINTS.AUTH.RESET_PASSWORD, {
        token,
        email,
        password: data.password,
        password_confirmation: data.password_confirmation,
      });

      setSuccess(t("resetPassword.successMessage"));
      setTimeout(() => navigate(ROUTES.LOGIN), 2000);
    } catch (err: any) {
      setServerError(err.response?.data?.message || t("resetPassword.failed"));
    }
  };

  return (
    <Container>
      <Card>
        <Header>
          <Logo>{t("app.name")}</Logo>
          <Subtitle>{t("app.subtitle")}</Subtitle>
        </Header>

        <FormEl onSubmit={handleSubmit(onSubmit)}>
          <Title>{t("resetPassword.title")}</Title>

          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}

          <InputGroup>
            <CustomInput
              label={t("resetPassword.newPassword")}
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

          <InputGroup>
            <CustomInput
              label={t("resetPassword.confirmPassword")}
              type={showConfirm ? "text" : "password"}
              error={errors.password_confirmation?.message}
              suffix={
                <EyeIcon onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <AiFillEyeInvisible /> : <AiFillEye />}
                </EyeIcon>
              }
              {...register("password_confirmation", {
                required: t("validation.confirmPasswordRequired"),
                validate: (value) =>
                  value === password || t("register.passwordsMismatch"),
              })}
            />
          </InputGroup>

          <CustomButton
            type="submit"
            loading={isSubmitting}
            loadingText={t("resetPassword.submitting")}
          >
            {t("resetPassword.submit")}
          </CustomButton>

          <LinkText>
            <Link to={ROUTES.LOGIN}>{t("resetPassword.backToLogin")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default ResetPassword;
