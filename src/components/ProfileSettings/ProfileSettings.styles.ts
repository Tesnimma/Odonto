import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const ProfileStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionCard = styled.section`
  padding: 22px;
  border-radius: 18px;
  border: 1px solid ${colors.gray200};
  background: ${colors.white};
`;

export const SectionTitle = styled.h3`
  margin: 0 0 16px;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
`;

export const SectionHint = styled.p`
  margin: -6px 0 16px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
`;

export const FormEl = styled.form`
  display: flex;
  flex-direction: column;
`;

export const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const FullRow = styled.div`
  grid-column: 1 / -1;
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const StatusText = styled.p<{ $tone: "success" | "error" }>`
  margin: -2px 0 16px;
  color: ${({ $tone }) => ($tone === "success" ? colors.success : colors.error)};
  font-size: ${typography.fontSize.sm};
`;

export const PasswordToggle = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: transparent;
  color: ${colors.primary};

  &:hover {
    background: ${colors.bgBlue};
  }
`;
