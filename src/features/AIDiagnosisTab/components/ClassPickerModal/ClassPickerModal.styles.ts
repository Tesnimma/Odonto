import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Dialog = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 20px 24px;
  width: min(420px, calc(100vw - 32px));
  box-shadow: 0 12px 32px ${colors.shadowHover};
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Title = styled.h3`
  margin: 0;
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textDark};
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
`;

export const ClassGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

export const ClassButton = styled.button<{ $selected: boolean }>`
  padding: 10px 8px;
  border-radius: 8px;
  border: 1px solid
    ${({ $selected }) => ($selected ? colors.primary : colors.gray200)};
  background: ${({ $selected }) =>
    $selected ? colors.bgLight : colors.white};
  color: ${({ $selected }) => ($selected ? colors.primary : colors.textDark)};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease,
    color 150ms ease;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

export const SecondaryButton = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid ${colors.gray200};
  background: ${colors.white};
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease;

  &:hover {
    border-color: ${colors.gray400};
    background: ${colors.gray100};
  }
`;

export const PrimaryButton = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid ${colors.primary};
  background: ${colors.primary};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition:
    background 150ms ease,
    opacity 150ms ease;

  &:hover:not(:disabled) {
    background: ${colors.primaryDark};
    border-color: ${colors.primaryDark};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
