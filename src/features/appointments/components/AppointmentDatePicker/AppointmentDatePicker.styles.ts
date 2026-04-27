import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

export const Label = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const Trigger = styled.button<{ $hasError?: boolean; $hasValue?: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border: 2px solid ${({ $hasError }) => ($hasError ? colors.error : colors.gray200)};
  border-radius: 10px;
  background: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${({ $hasValue }) => ($hasValue ? colors.textDark : colors.gray800)};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease;
  box-sizing: border-box;

  svg {
    color: ${colors.gray800};
    flex-shrink: 0;
  }

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? colors.error : colors.primary)};
  }
`;

export const Popover = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  border-radius: 12px;
  box-shadow: ${colors.shadow};
  padding: 10px;

  /* react-day-picker v9 CSS variables */
  --rdp-accent-color: ${colors.primary};
  --rdp-accent-background-color: ${colors.bgBlue};
  --rdp-disabled-opacity: 0.3;
`;

export const ErrorText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;