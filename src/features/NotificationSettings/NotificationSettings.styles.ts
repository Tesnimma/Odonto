import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const NotificationStack = styled.div`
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

export const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid ${colors.gray200};

  &:last-child {
    border-bottom: none;
  }
`;

export const ToggleLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
`;

export const ToggleDescription = styled.span`
  margin-top: 2px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
`;

export const ToggleLabelGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Toggle = styled.button<{ $active: boolean }>`
  position: relative;
  width: 44px;
  min-width: 44px;
  height: 24px;
  border: none;
  border-radius: 12px;
  background: ${({ $active }) => ($active ? colors.primary : colors.gray200)};
  cursor: pointer;
  transition: background 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: ${colors.white};
    transform: translateX(${({ $active }) => ($active ? "20px" : "0")});
    transition: transform 0.2s ease;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
`;

export const StatusText = styled.p<{ $tone: "success" | "error" }>`
  margin: -2px 0 16px;
  color: ${({ $tone }) => ($tone === "success" ? colors.success : colors.error)};
  font-size: ${typography.fontSize.sm};
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const DangerButton = styled.button`
  background: transparent;
  border: 1px solid ${colors.error};
  color: ${colors.error};
  border-radius: 10px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: ${typography.fontSize.sm};
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &:hover {
    background: ${colors.bgRed};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
`;
