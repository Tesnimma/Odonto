import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

import CustomInput from "../../components/CustomInput/CustomInput";
import CustomButton from "../../components/CustomButton/CustomButton";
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
} from "../../components/Form.styles";
import api from "../../api/axios";

function ResetPassword() {
  const [formData, setFormData] = useState({
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token || !email) {
      setError(t("resetPassword.invalidLink"));
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/reset-password", {
        token,
        email,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
      });

      setSuccess(t("resetPassword.successMessage"));
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || t("resetPassword.failed"));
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
          <Title>{t("resetPassword.title")}</Title>

          {error && <ErrorMessage>{error}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}

          <InputGroup>
            <CustomInput
              label={t("resetPassword.newPassword")}
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              required
              suffix={
                <EyeIcon onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                </EyeIcon>
              }
            />
          </InputGroup>

          <InputGroup>
            <CustomInput
              label={t("resetPassword.confirmPassword")}
              name="password_confirmation"
              type={showConfirm ? "text" : "password"}
              value={formData.password_confirmation}
              onChange={handleChange}
              required
              suffix={
                <EyeIcon onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <AiFillEyeInvisible /> : <AiFillEye />}
                </EyeIcon>
              }
            />
          </InputGroup>

          <CustomButton
            type="submit"
            loading={loading}
            loadingText={t("resetPassword.submitting")}
          >
            {t("resetPassword.submit")}
          </CustomButton>

          <LinkText>
            <Link to="/login">{t("resetPassword.backToLogin")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default ResetPassword;