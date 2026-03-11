import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const FiltersWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const AgeRangeWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const AgeInput = styled.input`
  width: 82px;
  padding: 10px 12px;
  border: 2px solid ${colors.gray200};
  border-radius: 10px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  background: ${colors.white};
  box-sizing: border-box;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${colors.gray300};
  }

  &:focus {
    outline: none;
    border-color: ${colors.primary};
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

export const AgeSeparator = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;
