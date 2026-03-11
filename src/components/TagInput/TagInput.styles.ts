import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
`;

export const Label = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const InputWrapper = styled.div<{ $hasError?: boolean }>`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border: 2px solid ${({ $hasError }) => ($hasError ? colors.error : colors.gray200)};
  border-radius: 10px;
  background: ${colors.white};
  cursor: text;
  transition: border-color 0.2s ease;
  min-height: 48px;
  align-items: center;

  &:focus-within {
    border-color: ${({ $hasError }) => ($hasError ? colors.error : colors.primary)};
  }
`;

export const Tag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: ${colors.light ?? colors.white};
  color: ${colors.primary};
  border-radius: 6px;
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  font-weight: ${typography.fontWeight.medium};
`;

export const TagRemove = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: ${colors.primary};
  line-height: 1;

  &:hover {
    color: ${colors.error};
  }
`;

export const TagInput = styled.input`
  border: none;
  outline: none;
  flex: 1;
  min-width: 120px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  background: transparent;
  padding: 2px 0;

  &::placeholder {
    color: ${colors.gray300};
  }
`;

export const Hint = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;