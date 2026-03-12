import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  width: 100%;
`;

export const Label = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const InputWrapper = styled.div<{ $hasError?: boolean }>`
  position: relative;
  width: 100%;

  svg {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    color: ${colors.gray300};
    pointer-events: none;
  }

  input {
    width: 100%;
    padding: 12px 12px 12px 40px;
    border: 2px solid ${({ $hasError }) => ($hasError ? colors.error : colors.gray200)};
    border-radius: 10px;
    font-size: ${typography.fontSize.sm};
    font-family: ${typography.fontFamily.primary};
    color: ${colors.textDark};
    background: ${colors.white};
    box-sizing: border-box;
    transition: border-color 0.2s ease;

    &::placeholder {
      color: ${colors.gray300};
    }

    &:focus {
      outline: none;
      border-color: ${({ $hasError }) => ($hasError ? colors.error : colors.primary)};
    }
  }
`;

export const Dropdown = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  z-index: 100;
  max-height: 220px;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 6px 0;
`;

export const DropdownItem = styled.li`
  padding: 10px 14px;
  cursor: pointer;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  transition: background 0.15s ease;

  &:hover {
    background: ${colors.bgMain};
  }
`;

export const DropdownMeta = styled.span`
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
  margin-left: 6px;
`;

export const SelectedPatient = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border: 2px solid ${colors.primary};
  border-radius: 10px;
  background: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const ClearButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${colors.textGray};
  display: flex;
  align-items: center;
  padding: 0;

  &:hover {
    color: ${colors.error};
  }
`;

export const ErrorText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;

export const EmptyText = styled.li`
  padding: 12px 14px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  text-align: center;
`;