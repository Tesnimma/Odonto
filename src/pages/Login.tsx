import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import colors from "../constants/colors";
import typography from "../constants/typography";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isLinkHovered, setIsLinkHovered] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent form from refreshing the page
    setError("");
    setLoading(true);
    try {
      await login({ email, password }); // chbih yekhou barcha wa9t lena
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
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
          <h2 style={styles.title}>Login</h2>
          {error && <div style={styles.error}>{error}</div>}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              style={styles.input}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div style={{ ...styles.inputGroup, position: "relative" }}>
            <label style={styles.label}>Password</label>
            <input
              type={showPassword ? "text" : "password"} 
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value)
              }
              style={{ ...styles.input }}
              placeholder="Enter your password"
              required
            />
           
            <div
              style={{
                position: "absolute",
                top: "53%",
                right: "10px",
                cursor: "pointer",
                color: colors.primary,
              }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <AiFillEyeInvisible size={20} />
              ) : (
                <AiFillEye size={20} />
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              backgroundColor: isButtonHovered
                ? colors.secondary
                : colors.primary,
            }}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
          >
            Login
          </button>
          <p style={styles.link}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                ...styles.linkText,
                textDecoration: isLinkHovered ? "underline" : "none",
              }}
              onMouseEnter={() => setIsLinkHovered(true)}
              onMouseLeave={() => setIsLinkHovered(false)}
            >
              Register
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
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 40px ${colors.shadow}",
    width: "100%",
    maxWidth: "400px",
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
    marginBottom: "20px",
    color: colors.textDark,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: "20px",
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
    fontSize: typography.fontSize.base,
    transition: "border 0.3s",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: colors.primary,
    color: colors.white,
    border: "none",
    borderRadius: "8px",
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    cursor: "pointer",
    transition: "background 0.3s",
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
    fontWeight: typography.fontWeight.bold,
  },
};

export default Login;
