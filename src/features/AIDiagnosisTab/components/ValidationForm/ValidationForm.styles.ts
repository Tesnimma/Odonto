import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid ${colors.gray200};
  border-radius: 10px;
  background: ${colors.bgLight};
  margin-top: 13px;
  margin-bottom: 13px;
`;

export const FormTitle = styled.h4`
  margin: 0 0 8px 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
`;



export const NotesTextarea = styled.textarea`
  width: 100%;
  padding: 10px;
  border: 1px solid ${colors.gray300};
  border-radius: 8px;
  background: ${colors.white};
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  resize: vertical;
  min-height: 80px;
  &::placeholder {
    color: ${colors.textGray};
  }

  &:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px ${colors.boxShadow};
  }
`;
