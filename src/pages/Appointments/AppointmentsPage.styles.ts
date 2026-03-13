import styled from "styled-components";
import { colors } from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

export const ViewToggle = styled.div`
  display: flex;
  border: 1.5px solid ${colors.gray200};
  border-radius: 8px;
  overflow: hidden;
`;

export const ToggleBtn = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: none;
  cursor: pointer;
  font-family: ${typography.fontFamily};
  font-size: ${typography.fontSize.sm};
  background: ${({ $active }) => ($active ? colors.primary : colors.white)};
  color: ${({ $active }) => ($active ? colors.white : colors.textGray)};
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? colors.primary : colors.bgMain)};
  }
`;
