import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
  overflow-y: auto;
`;

export const Container = styled.div`
  background: ${colors.white};
  border-radius: 16px;
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px ${colors.shadowHover};
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 28px;
  border-bottom: 1px solid ${colors.gray200};
  position: sticky;
  top: 0;
  background: ${colors.white};
  z-index: 1;
  border-radius: 16px 16px 0 0;
`;

export const Title = styled.h2`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: ${colors.bgMain};
  border-radius: 8px;
  cursor: pointer;
  color: ${colors.textGray};
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: ${colors.gray200};
    color: ${colors.textDark};
  }
`;

export const Body = styled.div`
  padding: 28px;
  flex: 1;
`;