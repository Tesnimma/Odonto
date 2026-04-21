import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const AssistantsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const Title = styled.h3`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
`;

export const StatusText = styled.p<{ $tone: "success" | "error" }>`
  margin: 0;
  color: ${({ $tone }) => ($tone === "success" ? colors.success : colors.error)};
  font-size: ${typography.fontSize.sm};
`;

export const LockedState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  border: 1px solid ${colors.gray200};
  border-radius: 18px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.base};
  text-align: center;
  padding: 24px;
`;

export const AssistantList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const AssistantCard = styled.article`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  border: 1px solid ${colors.gray200};
  border-radius: 16px;
  background: ${colors.white};

  @media (max-width: 680px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const AssistantInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const AssistantName = styled.h4`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
`;

export const AssistantEmail = styled.p`
  margin: 0;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  word-break: break-word;
`;

export const AssistantActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 680px) {
    width: 100%;
    justify-content: flex-end;
  }
`;

export const ActionIconButton = styled.button<{ $danger?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid ${({ $danger }) => ($danger ? colors.error : colors.gray200)};
  background: ${colors.white};
  color: ${({ $danger }) => ($danger ? colors.error : colors.textGray)};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $danger }) => ($danger ? colors.bgRed : colors.bgMain)};
  }
`;

export const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.base};
  text-align: center;
  padding: 16px;
`;

export const FormEl = styled.form`
  display: flex;
  flex-direction: column;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 14px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const FullRow = styled.div`
  grid-column: 1 / -1;
`;

export const FieldHint = styled.p`
  margin: -12px 0 18px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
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

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  flex-wrap: wrap;
`;
