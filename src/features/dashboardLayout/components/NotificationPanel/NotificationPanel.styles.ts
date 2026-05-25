import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Panel = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 360px;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  border-radius: 14px;
  box-shadow: ${colors.shadow};
  z-index: 200;
  overflow: hidden;
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px 12px;
  border-bottom: 1px solid ${colors.gray200};

  span {
    font-size: ${typography.fontSize.sm};
    font-weight: ${typography.fontWeight.semibold};
    font-family: ${typography.fontFamily.primary};
    color: ${colors.textDark};
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: ${typography.fontSize.xs};
    font-family: ${typography.fontFamily.primary};
    color: ${colors.primary};
    font-weight: ${typography.fontWeight.medium};
    padding: 0;

    &:hover {
      color: ${colors.primaryDark};
    }
  }
`;

export const NotificationList = styled.div`
  max-height: 380px;
  overflow-y: auto;
`;

export const NotificationItem = styled.div<{ $unread: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 20px;
  cursor: pointer;
  background: ${({ $unread }) => ($unread ? colors.bgBlue : colors.white)};
  border-bottom: 1px solid ${colors.gray100};
  transition: background 0.15s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${colors.gray100};
  }
`;

export const NotificationIcon = styled.div<{ $type: string }>`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 16px;
  background: ${({ $type }) => {
    switch ($type) {
      case "diagnosis_ready":
      case "appointment":
      case "appointment_reminder":
      case "appointment_note_ready":
        return colors.bgBlue;
      default:
        return colors.gray100;
    }
  }};
  color: ${colors.primary};
`;

export const NotificationContent = styled.div`
  flex: 1;
  min-width: 0;
`;

export const NotificationTitle = styled.p`
  margin: 0 0 2px;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const NotificationBody = styled.p`
  margin: 0 0 4px;
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`;

export const NotificationTime = styled.span`
  font-size: 11px;
  font-family: ${typography.fontFamily.primary};
  color: ${colors.gray400};
`;

export const EmptyState = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
`;
