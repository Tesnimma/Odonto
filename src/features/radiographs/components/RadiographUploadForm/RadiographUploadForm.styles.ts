import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const DropZone = styled.div<{ $isDragging: boolean; $hasError: boolean; $hasFile: boolean }>`
  border: 2px dashed ${({ $hasError, $isDragging, $hasFile }) =>
    $hasError ? colors.error :
    $hasFile ? colors.primary :
    $isDragging ? colors.primary : colors.gray200};
  border-radius: 12px;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${({ $isDragging, $hasFile }) =>
    $isDragging || $hasFile ? colors.shadow : colors.bgMain};
  text-align: center;

  &:hover {
    border-color: ${colors.primary};
    background: ${colors.shadowHover};
  }
`;

export const DropZoneIcon = styled.div`
  color: ${colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DropZoneText = styled.p`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  margin: 0;

  span {
    color: ${colors.primary};
    font-weight: ${typography.fontWeight.medium};
    cursor: pointer;
  }
`;

export const DropZoneHint = styled.p`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.gray300};
  margin: 0;
`;

export const FilePreview = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const PreviewImage = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid ${colors.gray200};
`;

export const FileName = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  font-weight: ${typography.fontWeight.medium};
`;

export const FileSize = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const RemoveFile = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${colors.error};
  display: flex;
  align-items: center;
  margin-left: auto;
  padding: 4px;

  &:hover {
    opacity: 0.7;
  }
`;

export const ErrorText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;

export const TextareaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const TextareaLabel = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const Textarea = styled.textarea<{ $hasError?: boolean }>`
  width: 100%;
  padding: 12px 14px;
  border: 2px solid ${({ $hasError }) => ($hasError ? colors.error : colors.gray200)};
  border-radius: 10px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  background: ${colors.white};
  box-sizing: border-box;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${colors.gray300};
  }

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? colors.error : colors.primary)};
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid ${colors.gray200};
`;

export const ErrorBanner = styled.div`
  background: ${colors.bgRed};
  color: ${colors.error};
  padding: 12px 16px;
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  border-left: 4px solid ${colors.error};
`;