import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

// ── Stats Grid ────────────────────────────────────────────────────────────────

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const StatCardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

export const StatLabel = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  max-width: 140px;
  line-height: 1.4;
`;

export const StatIconWrapper = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: ${colors.bgMain};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.primary};
  flex-shrink: 0;
`;

export const StatValue = styled.h3`
  font-size: ${typography.fontSize.xxl};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const StatTrend = styled.span<{ $positive: boolean }>`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${({ $positive }) => ($positive ? colors.success : colors.error)};
  display: flex;
  align-items: center;
  gap: 4px;
`;

// ── Section Title ─────────────────────────────────────────────────────────────

export const SectionTitle = styled.h2`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0 0 16px 0;
`;

// ── Quick Actions ─────────────────────────────────────────────────────────────

export const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const QuickActionCard = styled.button`
  background: ${colors.white};
  border: none;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  cursor: pointer;
  box-shadow: 0 2px 8px ${colors.shadow};
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    box-shadow: 0 4px 16px ${colors.shadow};
    transform: translateY(-2px);
  }
`;

export const QuickActionIcon = styled.div<{ $color: string }>`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.white};
  flex-shrink: 0;
`;

export const QuickActionLabel = styled.span`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

// ── Bottom Row ────────────────────────────────────────────────────────────────

export const BottomRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const PanelCard = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

export const PanelTitle = styled.h3`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const ViewAllLink = styled.button`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.primary};
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;

// ── Activity List ─────────────────────────────────────────────────────────────

export const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ActivityItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${colors.gray200};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const ActivityText = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const ActivityTime = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  display: flex;
  align-items: center;
  gap: 4px;
`;

// ── Appointments List ─────────────────────────────────────────────────────────

export const AppointmentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AppointmentItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const AppointmentInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const AppointmentName = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const AppointmentTime = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const AppointmentBadge = styled.span`
  background: ${colors.light};
  color: ${colors.primaryDark};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  padding: 4px 12px;
  border-radius: 20px;
`;