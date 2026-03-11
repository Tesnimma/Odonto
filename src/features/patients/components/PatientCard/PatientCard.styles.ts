import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 4px 16px ${colors.shadowHover};
    transform: translateY(-2px);
  }
`;

export const CardName = styled.h3`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
  text-transform: capitalize;
`;

export const CardInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CardInfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};

  svg {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
    color: ${colors.gray300};
  }
`;

export const CardDivider = styled.div`
  height: 1px;
  background: ${colors.gray200};
`;

export const CardMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CardMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardMetaLabel = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const CardMetaValue = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.normal};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.light};
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`;

export const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  color: ${colors.gray300};
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    background: ${colors.bgMain};
    color: ${colors.error};
  }
`;