import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { RegisterData } from "../types/auth.types";
import colors from "../constants/colors";
import typography from "../constants/typography";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

function Register() {
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "dentist",
  });
  const [assistantData, setAssistantData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isLinkHovered, setIsLinkHovered] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [hasAssistant, setHasAssistant] = useState<"yes" | "no" | "">("");
  const [showAssistantPassword, setShowAssistantPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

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
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await register({
        ...formData,
        assistant: hasAssistant === "yes" ? assistantData : null,
      });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.logo}>Odonto</h1>
          <p style={styles.subtitle}>AI-Powered Dental Diagnosis Platform</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>Create Account</h2>
          {error && <div style={styles.error}>{error}</div>}

          {/* Dentist Name */}
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Password */}
          <div style={{ ...styles.inputGroup, position: "relative" }}>
            <label style={styles.label}>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              minLength={8}
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div style={{ ...styles.inputGroup, position: "relative" }}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="password_confirmation"
              value={formData.password_confirmation}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeIcon}
            >
              {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </span>
          </div>

          {/* Assistant Question */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Do you have a medical assistant?</label>
            <div>
              <label style={{ marginRight: "15px" }}>
                <input
                  type="radio"
                  name="hasAssistant"
                  value="yes"
                  checked={hasAssistant === "yes"}
                  onChange={(e) =>
                    setHasAssistant(e.target.value as "yes" | "no")
                  }
                  required
                />{" "}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="hasAssistant"
                  value="no"
                  checked={hasAssistant === "no"}
                  onChange={(e) =>
                    setHasAssistant(e.target.value as "yes" | "no")
                  }
                  required
                />{" "}
                No
              </label>
            </div>
          </div>

          {/* Assistant fields if answered Yes */}
          {hasAssistant === "yes" && (
            <>
              <div style={styles.row}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Assistant First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={assistantData.firstName}
                    onChange={handleAssistantChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Assistant Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={assistantData.lastName}
                    onChange={handleAssistantChange}
                    style={styles.input}
                    required
                  />
                </div>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Assistant Email</label>
                <input
                  type="email"
                  name="email"
                  value={assistantData.email}
                  onChange={handleAssistantChange}
                  style={styles.input}
                  required
                />
              </div>

              <div style={{ ...styles.inputGroup, position: "relative" }}>
                <label style={styles.label}>Assistant Password</label>
                <input
                  type={showAssistantPassword ? "text" : "password"}
                  name="password"
                  value={assistantData.password}
                  onChange={handleAssistantChange}
                  style={styles.input}
                  minLength={8}
                  required
                />
                <span
                  onClick={() =>
                    setShowAssistantPassword(!showAssistantPassword)
                  }
                  style={styles.eyeIcon}
                >
                  {showAssistantPassword ? (
                    <AiFillEyeInvisible />
                  ) : (
                    <AiFillEye />
                  )}
                </span>
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              ...styles.button,
              backgroundColor: isButtonHovered
                ? colors.secondary
                : colors.primary,
            }}
            disabled={loading}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

          {/* Login Link */}
          <p style={styles.link}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                ...styles.linkText,
                textDecoration: isLinkHovered ? "underline" : "none",
              }}
              onMouseEnter={() => setIsLinkHovered(true)}
              onMouseLeave={() => setIsLinkHovered(false)}
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: colors.gradientMain,
    fontFamily: typography.fontFamily.primary,
    padding: "20px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 40px ${colors.shadow}",
    width: "100%",
    maxWidth: "500px",
    padding: "40px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  logo: {
    fontSize: typography.fontSize.xxl,
    margin: "0 0 10px 0",
    color: colors.primary,
  },
  subtitle: {
    color: colors.textGray,
    fontSize: typography.fontSize.sm,
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: typography.fontSize.xl,
    marginBottom: "25px",
    color: colors.textDark,
    textAlign: "center",
  },
  row: {
    display: "flex",
    gap: "15px",
  },
  inputGroup: {
    marginBottom: "20px",
    flex: 1,
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: colors.textGray,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "2px solid " + colors.gray300,
    borderRadius: "8px",
    fontSize: typography.fontSize.sm,
    boxSizing: "border-box",
  },
  eyeIcon: {
    position: "absolute",
    right: "10px",
    top: "55%",
    cursor: "pointer",
    color: colors.primary,
    fontSize: "20px",
  },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: colors.primary,
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    cursor: "pointer",
    marginTop: "10px",
  },
  error: {
    backgroundColor: colors.white,
    color: colors.error,
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: typography.fontSize.sm,
  },
  link: {
    textAlign: "center",
    marginTop: "20px",
    color: colors.textGray,
    fontSize: typography.fontSize.sm,
  },
  linkText: {
    color: colors.primary,
    textDecoration: "none",
    fontWeight: typography.fontWeight.semibold,
  },
};

export default Register;
