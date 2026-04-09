import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const ClinicStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ClinicSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ClinicSectionHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const ClinicSectionTitle = styled.h3`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
`;

export const ScheduleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin: 24px 0 28px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const DayCard = styled.article<{ $enabled: boolean }>`
  padding: 18px;
  border-radius: 18px;
  border: 1px solid
    ${({ $enabled }) => ($enabled ? colors.light : colors.gray200)};
  background: ${({ $enabled }) => ($enabled ? colors.bgLight : colors.white)};
`;

export const DayHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
`;

export const DayTitleWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const DayName = styled.h4`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.base};
`;

export const DayCaption = styled.p`
  margin: 0;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
  letter-spacing: 0.04em;
`;

export const ToggleButton = styled.button<{ $enabled: boolean }>`
  border: none;
  border-radius: 999px;
  padding: 8px 14px;
  background: ${({ $enabled }) => ($enabled ? colors.primary : colors.gray100)};
  color: ${({ $enabled }) => ($enabled ? colors.white : colors.textGray)};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
`;

export const TimeRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const DaySummary = styled.p`
  margin: 0;
  padding-top: 4px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
`;
