import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const ButtonRow = styled.div`
  display: flex;
  gap: 11px;
  justify-content: flex-end;
  margin-left: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    margin-left: 0;
  }
`;

export const Notice = styled.p<{ $tone?: "muted" | "warning" | "success" }>`
  margin: 0;
  color: ${({ $tone }) => {
    if ($tone === "warning") return colors.warning;
    if ($tone === "success") return colors.success;
    return colors.textGray;
  }};
  font-size: ${typography.fontSize.sm};
`;
