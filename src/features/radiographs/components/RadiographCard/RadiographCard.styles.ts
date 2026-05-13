import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Card = styled.div<{ $isSelected?: boolean }>`
  background: ${colors.white};
  border-radius: 12px;
  border: 1px solid ${({ $isSelected }) => $isSelected ? colors.primary : colors.gray200};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    box-shadow: 0 4px 16px ${colors.shadowHover};
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: ${colors.bgMain};
  overflow: hidden;
  cursor: pointer;
`;

export const RadioImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;

  ${ImageWrapper}:hover & {
    transform: scale(1.03);
  }
`;

export const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${colors.shadowHover};
  transition: background 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${ImageWrapper}:hover & {
    background: ${colors.overlay};
  }
`;

export const ZoomIcon = styled.div`
  color: ${colors.white};
  opacity: 0;
  transition: opacity 0.2s ease;

  ${ImageWrapper}:hover & {
    opacity: 1;
  }
`;

export const CardBody = styled.div`
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const DateText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const DeleteBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${colors.error};
  background: ${colors.white};
  color: ${colors.error};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${colors.bgRed};
    
  }
`;

export const ImageTypeText = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  text-transform: capitalize;
`;