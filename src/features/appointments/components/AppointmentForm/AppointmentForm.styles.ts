import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const TextareaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const TextareaLabel = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const Textarea = styled.textarea<{ $hasError?: boolean }>`
  width: 100%;
  padding: 12px 14px;
  border: 2px solid ${({ $hasError }) => ($hasError ? colors.error : colors.gray200)};
  border-radius: 10px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  background: ${colors.white};
  box-sizing: border-box;
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${colors.gray300};
  }

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? colors.error : colors.primary)};
  }
`;

export const ErrorText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid ${colors.gray200};
`;

export const ErrorBanner = styled.div`
  background: ${colors.bgMain};
  color: ${colors.error};
  padding: 12px 16px;
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  border-left: 4px solid ${colors.error};
`;