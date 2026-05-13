import styled from "styled-components";
import typography from "../../../../config/constants/typography";
import colors from "../../../../config/constants/colors";

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  background: ${colors.bgLight};
  font-family: ${typography.fontFamily.primary};

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

export const BrandPanel = styled.aside`
  flex: 1.15;
  background: ${colors.gradientMain};
  color: ${colors.white};
  padding: 64px 56px;
  display: flex;
  flex-direction: column;
  gap: 60px;
  position: relative;
  overflow: hidden;

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: ${colors.shadow};
    pointer-events: none;
  }

  &::before {
    width: 320px;
    height: 320px;
    top: -120px;
    right: -120px;
  }

  &::after {
    width: 220px;
    height: 220px;
    bottom: -80px;
    left: -60px;
  }

  @media (max-width: 900px) {
    padding: 40px 32px;
    flex: none;
  }
`;

export const BrandLogo = styled.img`
  display: block;
  height: 64px;
  width: auto;
  max-width: 250px;
  object-fit: contain;
  position: relative;
  z-index: 1;
`;

export const BrandContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 440px;
`;

export const BrandHeadline = styled.h2`
  font-size: 36px;
  font-weight: ${typography.fontWeight.bold};
  line-height: 1.2;
  margin: 0 0 16px 0;

  @media (max-width: 900px) {
    font-size: 26px;
  }
`;

export const BrandTagline = styled.p`
  font-size: ${typography.fontSize.base};
  color: ${colors.textLight};
  margin: 0 0 32px 0;
  line-height: 1.6;
`;

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: ${typography.fontSize.base};
  color: ${colors.white};
`;

export const FeatureCheck = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${colors.shadow};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 14px;
  font-weight: ${typography.fontWeight.bold};
`;

export const BrandFooter = styled.p`
  position: relative;
  z-index: 1;
  font-size: ${typography.fontSize.xs};
  color: ${colors.textLight};
`;

export const FormPanel = styled.section`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
`;

export const FormCard = styled.div`
  width: 100%;
  max-width: 420px;
`;

export const FormHeader = styled.div`
  margin-bottom: 32px;
`;

export const FormTitle = styled.h1`
  font-size: 28px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textDark};
  margin: 0 0 8px 0;
`;

export const FormSubtitle = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
  margin: 0;
`;
