import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Select = styled.select`
  padding: 10px 36px 10px 12px;
  border: 2px solid ${colors.gray200};
  border-radius: 10px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  background: ${colors.white};
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  transition: border-color 0.2s ease;
  min-width: 140px;

  &:focus {
    outline: none;
    border-color: ${colors.primary};
  }

  &:hover {
    border-color: ${colors.gray300};
  }
`;