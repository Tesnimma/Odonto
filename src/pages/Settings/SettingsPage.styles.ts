import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: -18px;
`;

export const Tabs = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  width: fit-content;
  max-width: 100%;
  padding: 5px;
  border-radius: 18px;
  background: ${colors.gray200};
`;

export const TabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: none;
  border-radius: 14px;
  background: ${({ $active }) => ($active ? colors.white : "transparent")};
  color: ${({ $active }) => ($active ? colors.textDark : colors.gray600)};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  cursor: pointer;
  box-shadow: ${({ $active }) =>
    $active ? `0 6px 16px ${colors.shadow}` : "none"};
  transition:
    background 0.18s ease,
    color 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    color: ${colors.textDark};
  }
`;

export const ContentCard = styled.section<{ $plain?: boolean }>`
  padding: ${({ $plain }) => ($plain ? "0" : "30px")};
  border-radius: ${({ $plain }) => ($plain ? "0" : "24px")};
  border: ${({ $plain }) => ($plain ? "none" : `1px solid ${colors.gray200}`)};
  background: ${({ $plain }) => ($plain ? "transparent" : colors.white)};
  min-height: ${({ $plain }) => ($plain ? "auto" : "400px")};

  @media (max-width: 768px) {
    padding: ${({ $plain }) => ($plain ? "0" : "22px")};
  }
`;
