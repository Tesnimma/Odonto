import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
`;

export const Label = styled.label`
  
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};

  input[type="radio"] {
    cursor: pointer;
    accent-color: ${colors.primary};
  }
`;

export const Options = styled.div`
  display: flex;
  gap: 1rem;
`;

export const OptionLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
`;
