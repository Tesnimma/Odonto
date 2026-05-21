import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  display: inline-flex;
  background: ${colors.gray100};
  border-radius: 9999px;
  padding: 2px;
  gap: 2px;
`;

export const Button = styled.button<{ $active: boolean }>`
  border: none;
  background: ${({ $active }) => ($active ? colors.secondary : "transparent")};
  color: ${({ $active }) => ($active ? "white" : colors.gray800)};
  padding: 4px 0;
  width: 24px;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: ${typography.fontWeight.semibold};
  font-size: ${typography.fontSize.xs};
  line-height: 1;
  text-align: center;
`;
