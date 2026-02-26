import styled from "styled-components";
import colors from "../../constants/colors";
import typography from "../../constants/typography";

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.gradientMain};
  font-family: ${typography.fontFamily.primary};
  padding: 20px;
`;

export const Card = styled.div`
  background-color: ${colors.white};
  border-radius: 12px;
  box-shadow: 0 10px 40px ${colors.shadow};
  width: 100%;
  max-width: 600px;
  padding: 40px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

export const Logo = styled.h1`
  font-size: ${typography.fontSize.xxl};
  margin: 0 0 10px 0;
  color: ${colors.primary};
`;

export const Subtitle = styled.p`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  margin: 0;
`;

export const FormEl = styled.form`
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h2`
  font-size: ${typography.fontSize.xl};
  margin-bottom: 25px;
  color: ${colors.textDark};
  text-align: center;
`;

export const Row = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0;
  }
`;

export const InputGroup = styled.div`
  margin-bottom: 20px;
  flex: 1;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid ${colors.gray300};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  box-sizing: border-box;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${colors.primary};
  }

  &::placeholder {
    color: ${colors.gray300};
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const EyeIcon = styled.span`
  position: absolute;
  right: 10px;
  cursor: pointer;
  color: ${colors.primary};
  font-size: 20px;
  display: flex;
  align-items: center;
`;

export const RadioGroup = styled.div`
  display: flex;
  gap: 20px;

  label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: ${colors.textDark};
    font-size: ${typography.fontSize.sm};

    input[type="radio"] {
      cursor: pointer;
      accent-color: ${colors.primary};
    }
  }
`;

export const AssistantTitle = styled.h3`
  font-size: ${typography.fontSize.base};
  color: ${colors.textDark};
  margin: 0 0 20px 0;
  font-weight: ${typography.fontWeight.semibold};
`;

export const ErrorMessage = styled.div`
  background-color: ${colors.bgMain};
  color: ${colors.error};
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: ${typography.fontSize.sm};
  border-left: 4px solid ${colors.error};
`;

export const LinkText = styled.p`
  text-align: center;
  margin-top: 20px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};

  a {
    color: ${colors.primary};
    text-decoration: none;
    font-weight: ${typography.fontWeight.semibold};

    &:hover {
      text-decoration: underline;
    }
  }
`;

// Inline styles for compatibility with CustomInput/CustomButton
export const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  border: `2px solid ${colors.gray300}`,
  borderRadius: "8px",
  fontSize: typography.fontSize.sm,
  boxSizing: "border-box",
};

export const inputGroupStyle: React.CSSProperties = {
  marginBottom: "20px",
  flex: 1,
};

export const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "8px",
  color: colors.textGray,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.medium,
};

export const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px",
  backgroundColor: colors.primary,
  color: colors.white,
  border: "none",
  borderRadius: "8px",
  fontSize: typography.fontSize.base,
  fontWeight: typography.fontWeight.semibold,
  cursor: "pointer",
  marginTop: "10px",
};

export const linkStyle: React.CSSProperties = {
  textAlign: "center",
  marginTop: "20px",
  color: colors.textGray,
  fontSize: typography.fontSize.sm,
};

export const linkTextStyle: React.CSSProperties = {
  color: colors.primary,
  textDecoration: "none",
  fontWeight: typography.fontWeight.semibold,
};

export const errorStyle: React.CSSProperties = {
  backgroundColor: colors.bgMain,
  color: colors.error,
  padding: "12px",
  borderRadius: "8px",
  marginBottom: "20px",
  fontSize: typography.fontSize.sm,
};
