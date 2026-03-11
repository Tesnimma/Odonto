import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  position: relative;
  width: 100%;

  svg {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    color: ${colors.gray300};
    pointer-events: none;
  }

  input {
    width: 100%;
    padding: 12px 12px 12px 42px;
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
  }
`;