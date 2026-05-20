import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const ACTION_ACCENTS: Record<string, string> = {
  addPatient: colors.primary,
  scheduleAppointment: colors.secondary,
  uploadRadiograph: colors.primaryDark,
};

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const SectionTitle = styled.h2`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ActionButton = styled.button`
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  box-shadow: 0 2px 8px ${colors.shadow};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px ${colors.shadowHover};
    border-color: ${colors.primaryOverlayLight};
  }
`;

export const IconCircle = styled.div<{ $accent: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${({ $accent }) => $accent};
  color: ${colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const ActionLabel = styled.span`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;
