import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Group = styled.div`
  margin-bottom: 20px;
  flex: 1;
`;

export const InputWrapper = styled.div<{ $hasSuffix?: boolean }>`
  position: ${(p) => (p.$hasSuffix ? "relative" : "static")};
  width: 100%;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: ${colors.gray800};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
`;

export const InputEl = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: 12px;
  border: 2px solid ${colors.gray100};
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

  &:disabled {
    background-color: ${colors.gray100};
    cursor: not-allowed;
  }
  border-color: ${({ $hasError }) =>
    $hasError ? "red" : "your-default-border-color"};
`;

export const Suffix = styled.div`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: auto;
`;

export const ErrorText = styled.span`
  display: block;
  min-height: 16px;
  margin-top: 4px;
  font-size: ${typography.fontSize.xs};
  line-height: 1.3;
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;
