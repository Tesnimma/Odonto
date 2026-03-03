import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import CustomInput from "../../components/CustomInput/CustomInput";
import CustomButton from "../../components/CustomButton/CustomButton";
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
} from "../../components/Form.styles";

import api from "../../api/axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const { t } = useTranslation();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/auth/forgot-password", { email });
      setSuccess(t("forgotPassword.successMessage"));
    } catch (err: any) {
      setError(err.response?.data?.message || t("forgotPassword.failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <Header>
          <Logo>{t("app.name")}</Logo>
          <Subtitle>{t("app.subtitle")}</Subtitle>
        </Header>

        <FormEl onSubmit={handleSubmit}>

          {error && <ErrorMessage>{error}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}

          <InputGroup>
            <CustomInput
              label={t("forgotPassword.description")}
              name="email"
              type="email"
              value={email}
              placeholder={t("forgotPassword.email")}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
            />
          </InputGroup>

          <CustomButton
            type="submit"
            loading={loading}
            loadingText={t("forgotPassword.submitting")}
          >
            {t("forgotPassword.submit")}
          </CustomButton>

          <LinkText>
            <Link to="/login">{t("forgotPassword.backToLogin")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default ForgotPassword;