import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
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
  Title,
  ErrorMessage,
  InputGroup,
  LinkText,
  EyeIcon,
} from "../../components/Form.styles";
import {
  OptionsRow,
  RememberMeWrapper,
  Checkbox,
  ForgotPasswordLink,
} from "./Login.styles";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(formData);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || t("login.loginFailed"));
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
          <Title>{t("login.title")}</Title>
          {error && <ErrorMessage>{error}</ErrorMessage>}

          <InputGroup>
            <CustomInput
              label={t("login.email")}
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <InputGroup>
            <CustomInput
              label={t("login.password")}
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

          <OptionsRow>
            <RememberMeWrapper>
              <Checkbox
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              {t("login.rememberMe")}
            </RememberMeWrapper>

            <ForgotPasswordLink onClick={() => navigate("/forgot-password")}>
              {t("login.forgotPassword")}
            </ForgotPasswordLink>
          </OptionsRow>

          <CustomButton
            type="submit"
            loading={loading}
            loadingText={t("login.submitting")}
          >
            {t("login.submit")}
          </CustomButton>

          <LinkText>
            {t("login.noAccount")}{" "}
            <Link to="/register">{t("login.register")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default Login;
