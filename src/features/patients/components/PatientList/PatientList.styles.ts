import styled from "styled-components";
import { typography } from "../../../../config/constants/typography";
import { colors } from "../../../../config/constants/colors";
import { breakpoints } from "../../../../config/constants/breakpoints";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: -18px;
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const SearchArea = styled.div`
  flex: 1 1 240px;
  min-width: 200px;

  @media (max-width: ${breakpoints.mobile}) {
    flex-basis: 100%;
    min-width: 0;
  }
`;

export const AddAction = styled.div`
  margin-left: auto;
`;

export const ErrorMessage = styled.div`
  background-color: ${colors.bgMain};
  color: ${colors.error};
  padding: 12px;
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  border-left: 4px solid ${colors.error};
`;

export const LoadingTable = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  border: 1px solid ${colors.gray200};
  overflow: hidden;
`;

export const SkeletonHeader = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1.3fr 0.6fr 0.8fr 1.2fr 0.8fr;
  gap: 16px;
  padding: 16px;
  background: ${colors.bgMain};
  border-bottom: 1px solid ${colors.gray200};
`;

export const SkeletonRow = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1.3fr 0.6fr 0.8fr 1.2fr 0.8fr;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid ${colors.gray200};

  &:last-child {
    border-bottom: none;
  }
`;

export const SkeletonLine = styled.div<{ $width?: string; $height?: string }>`
  background: ${colors.gray200};
  border-radius: 6px;
  height: ${({ $height }) => $height ?? "14px"};
  width: ${({ $width }) => $width ?? "100%"};
  animation: pulse 1.5s ease-in-out infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }
`;

export const TotalCount = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;
