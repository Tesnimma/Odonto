import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { RegisterData } from "../../types/auth.types";
import * as S from "./Register.styles";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import CustomInput from "../../components/CustomInput/CustomInput";
import CustomButton from "../../components/CustomButton/CustomButton";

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
  const [hasAssistant, setHasAssistant] = useState<boolean | null>(null);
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
      await register({
        ...formData,
        assistant: hasAssistant ? assistantData : null,
      } as any);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || t("register.registrationFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.Container>
      <S.Card>
        <S.Header>
          <S.Logo>{t("app.name")}</S.Logo>
          <S.Subtitle>{t("app.subtitle")}</S.Subtitle>
        </S.Header>

        <S.FormEl onSubmit={handleSubmit}>
          <S.Title>{t("register.title")}</S.Title>

          {error && <S.ErrorMessage>{error}</S.ErrorMessage>}

          {/* Dentist Information */}
          <S.Row>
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
          </S.Row>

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
              <S.EyeIcon onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </S.EyeIcon>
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
              <S.EyeIcon
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </S.EyeIcon>
            }
          />

          {/* Assistant Question */}
          <S.InputGroup>
            <S.Label>{t("register.assistantQuestion")}</S.Label>
            <S.RadioGroup>
              <label>
                <input
                  type="radio"
                  name="hasAssistant"
                  value="true"
                  checked={hasAssistant === true}
                  onChange={() => setHasAssistant(true)}
                  required
                />
                {t("register.yes")}
              </label>
              <label>
                <input
                  type="radio"
                  name="hasAssistant"
                  value="false"
                  checked={hasAssistant === false}
                  onChange={() => setHasAssistant(false)}
                  required
                />
                {t("register.no")}
              </label>
            </S.RadioGroup>
          </S.InputGroup>

          {/* Assistant Information */}
          {hasAssistant === true && (
            <div>
              <S.AssistantTitle>{t("register.assistantInfo")}</S.AssistantTitle>

              <S.Row>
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
              </S.Row>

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
                  <S.EyeIcon
                    onClick={() =>
                      setShowAssistantPassword(!showAssistantPassword)
                    }
                  >
                    {showAssistantPassword ? (
                      <AiFillEyeInvisible />
                    ) : (
                      <AiFillEye />
                    )}
                  </S.EyeIcon>
                }
              />
            </div>
          )}

          {/* Submit Button */}
          <CustomButton
            type="submit"
            loading={loading}
            loadingText={t("register.creating")}
          >
            {t("register.submit")}
          </CustomButton>

          {/* Login Link */}
          <S.LinkText>
            {t("register.haveAccount")}{" "}
            <Link to="/login">{t("register.login")}</Link>
          </S.LinkText>
        </S.FormEl>
      </S.Card>
    </S.Container>
  );
}

export default Register;
