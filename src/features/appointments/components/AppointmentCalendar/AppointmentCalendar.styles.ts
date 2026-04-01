import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const CalendarWrapper = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  border: 1px solid ${colors.gray200};
  padding: 16px;

  /* react-big-calendar overrides */
  .rbc-calendar {
    font-family: ${typography.fontFamily.primary};
    font-size: ${typography.fontSize.sm};
    color: ${colors.textDark};
  }

  .rbc-toolbar {
    margin-bottom: 16px;
    gap: 8px;
    flex-wrap: wrap;
  }

  .rbc-toolbar-label {
    font-weight: ${typography.fontWeight.bold};
    font-size: ${typography.fontSize.base};
    color: ${colors.textDark};
  }

  .rbc-btn-group button {
    font-family: ${typography.fontFamily.primary};
    font-size: ${typography.fontSize.sm};
    color: ${colors.textDark};
    border: 1.5px solid ${colors.gray200};
    background: ${colors.white};
    cursor: pointer;
    padding: 6px 14px;
    transition: all 0.15s ease;

    &:hover {
      background: ${colors.bgMain};
    }

    &.rbc-active {
      background: ${colors.primary};
      color: ${colors.white};
      border-color: ${colors.primary};
    }
  }

  .rbc-header {
    font-size: ${typography.fontSize.xs};
    font-weight: ${typography.fontWeight.bold};
    color: ${colors.textGray};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 8px 0;
    border-bottom: 1px solid ${colors.gray200};
  }

  .rbc-event {
    border-radius: 6px;
    font-size: ${typography.fontSize.xs};
    font-family: ${typography.fontFamily.primary};
    padding: 2px 6px;
    border: none;
  }

  .rbc-event.status-confirmed {
  background: ${colors.bgGreen};
    color: ${colors.success};
  }

  .rbc-event.status-pending {
    background: ${colors.bgYellow};
    color: ${colors.warning};
  }
  .rbc-event.status-cancelled {
    background: ${colors.bgRed};
    color: ${colors.error};
  }
  .rbc-event.status-completed {
    background: ${colors.bgBlue};
    color: ${colors.primary};
  }

  .rbc-off-range-bg {
    background: ${colors.bgMain};
  }

  .rbc-date-cell {
    font-size: ${typography.fontSize.xs};
    color: ${colors.textGray};
    padding: 4px 6px;
  }

  .rbc-show-more {
    font-size: ${typography.fontSize.xs};
    color: ${colors.primary};
    font-family: ${typography.fontFamily.primary};
  }
`;
