import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  display: inline-flex;
  background: ${colors.gray100};
  border-radius: 9999px;
  padding: 3px;
`;

export const Button = styled.button<{ $active: boolean }>`
  border: none;
  background: ${({ $active }) => ($active ? colors.secondary : "transparent")};
  color: ${({ $active }) => ($active ? "white" : colors.gray800)};
  padding: 5px 6px;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: ${typography.fontWeight.semibold};

  &:not(:last-child) {
    margin-right: 4px;
  }
`;
