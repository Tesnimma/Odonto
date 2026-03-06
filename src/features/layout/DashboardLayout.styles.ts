import styled from "styled-components";
import { colors } from "../../config/constants/colors";
import { typography } from "../../config/constants/typography";


export const ShellWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${colors.bgMain};
  font-family: ${typography.fontFamily.primary};
`;

export const MainArea = styled.div`
  flex: 1;
  margin-left: 260px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const PageContent = styled.main`
  flex: 1;
  padding: 36px;
  background-color: ${colors.bgMain};
`;