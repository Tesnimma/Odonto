import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { RegisterData } from "../../types/auth.types";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import CustomInput from "../../components/CustomInput/CustomInput";
import CustomButton from "../../components/CustomButton/CustomButton";
import RadioGroup from "../../components/RadioGroup/RadioGroup";
import {
  Container,
  ErrorMessage,
  EyeIcon,
  FormEl,
  Header,
  InputGroup,
  LinkText,
  Logo,
  Subtitle,
  Title,
} from "../../components/Form.styles";
import { AssistantTitle, Row, Card } from "./Register.styles";

interface AssistantData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

function Register() {
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "dentist",
  });

  const [assistantData, setAssistantData] = useState<AssistantData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [hasAssistant, setHasAssistant] = useState<boolean>(false);
  const [showAssistantPassword, setShowAssistantPassword] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAssistantChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAssistantData({
      ...assistantData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.password_confirmation) {
      setError(t("register.passwordsMismatch"));
      setLoading(false);
      return;
    }

    try {
      // Only include assistant if dentist has one
      const payload: RegisterData & { assistant?: AssistantData } = {
        ...formData,
      };

      if (hasAssistant) {
        payload.assistant = { ...assistantData };
      }

      await register(payload);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || t("register.registrationFailed"));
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
          <Title>{t("register.title")}</Title>
          {error && <ErrorMessage>{error}</ErrorMessage>}

          {/* Dentist Information */}
          <Row>
            <CustomInput
              label={t("register.firstName")}
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <CustomInput
              label={t("register.lastName")}
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </Row>

          <CustomInput
            label={t("register.email")}
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <CustomInput
            label={t("register.password")}
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            minLength={8}
            required
            suffix={
              <EyeIcon onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </EyeIcon>
            }
          />

          <CustomInput
            label={t("register.confirmPassword")}
            name="password_confirmation"
            type={showConfirmPassword ? "text" : "password"}
            value={formData.password_confirmation}
            onChange={handleChange}
            required
            suffix={
              <EyeIcon
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </EyeIcon>
            }
          />

          {/* Assistant Question */}
          <InputGroup>
            <RadioGroup
              label={t("register.assistantQuestion")}
              name="hasAssistant"
              value={hasAssistant}
              onChange={(val) => setHasAssistant(Boolean(val))}
              required
              options={[
                { label: t("register.yes"), value: true },
                { label: t("register.no"), value: false },
              ]}
            />
          </InputGroup>

          {/* Assistant Information */}
          {hasAssistant && (
            <>
              <AssistantTitle>{t("register.assistantInfo")}</AssistantTitle>
              <Row>
                <CustomInput
                  label={t("register.assistantFirstName")}
                  name="firstName"
                  value={assistantData.firstName}
                  onChange={handleAssistantChange}
                  required
                />
                <CustomInput
                  label={t("register.assistantLastName")}
                  name="lastName"
                  value={assistantData.lastName}
                  onChange={handleAssistantChange}
                  required
                />
              </Row>

              <CustomInput
                label={t("register.assistantEmail")}
                name="email"
                type="email"
                value={assistantData.email}
                onChange={handleAssistantChange}
                required
              />

              <CustomInput
                label={t("register.assistantPassword")}
                name="password"
                type={showAssistantPassword ? "text" : "password"}
                value={assistantData.password}
                onChange={handleAssistantChange}
                minLength={8}
                required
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
              />
            </>
          )}

          <CustomButton
            type="submit"
            loading={loading}
            loadingText={t("register.creating")}
          >
            {t("register.submit")}
          </CustomButton>

          <LinkText>
            {t("register.haveAccount")}{" "}
            <Link to="/login">{t("register.login")}</Link>
          </LinkText>
        </FormEl>
      </Card>
    </Container>
  );
}

export default Register;
