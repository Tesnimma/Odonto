import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
`;

export const ListHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
  margin-top: 14px;
`;

export const ListTitle = styled.h3`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  border-radius: 14px;
  background: ${colors.error};
  color: ${colors.white};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
`;

export const FindingsListScroll = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.gray300};
    border-radius: 3px;

    &:hover {
      background: ${colors.gray400};
    }
  }
`;

export const EmptyMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 10px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  text-align: center;
  padding: 20px;
`;
