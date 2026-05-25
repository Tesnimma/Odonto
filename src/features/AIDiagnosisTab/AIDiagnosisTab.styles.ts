import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const TabContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0 16px;
  margin-top: 0px;
  height: 100%;
  overflow-y: auto;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const FindingsSection = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ReportSection = styled.div`
  flex: 0 0 auto;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const GenerateReportError = styled.p`
  margin: 0;
  padding: 10px 14px;
  border-radius: 8px;
  background: ${colors.bgRed};
  color: ${colors.error};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  text-align: center;
`;

export const FeedbackSuccess = styled.p`
  margin: 8px 0 0;
  padding: 10px 14px;
  border-radius: 8px;
  background: ${colors.bgGreen};
  color: ${colors.success};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  text-align: center;
`;
