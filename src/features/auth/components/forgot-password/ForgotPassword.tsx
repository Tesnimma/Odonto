import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import CustomInput from "../../../../components/CustomInput/CustomInput";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  Container,
  Card,
  Header,
  Logo,
  Subtitle,
  FormEl,
  ErrorMessage,
  InputGroup,
  LinkText,
  SuccessMessage,
} from "../../../../components/Form.styles";
import { ROUTES } from "../../../../config/constants/routes";
import { useForgotPasswordMutation } from "../../../../redux/api/authApi";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";

type ForgotPasswordFormData = {
  email: string;
};

function ForgotPassword() {
  const [serverError, setServerError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const { t } = useTranslation();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setServerError("");
    setSuccess("");
    try {
      await forgotPassword(data).unwrap();
      setSuccess(t("forgotPassword.successMessage"));
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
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
          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}

          <InputGroup>
            <CustomInput
              label={t("forgotPassword.description")}
              type="email"
              placeholder={t("forgotPassword.email")}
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

          <CustomButton
            type="submit"
            loading={isLoading}
            loadingText={t("forgotPassword.submitting")}
          >
            {t("forgotPassword.submit")}
          </CustomButton>

          <LinkText>
            <Link to={ROUTES.LOGIN}>{t("forgotPassword.backToLogin")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default ForgotPassword;