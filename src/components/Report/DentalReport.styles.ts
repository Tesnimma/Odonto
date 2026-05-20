import styled, { keyframes } from "styled-components";
import { colors } from "../../config/constants/colors";

const ACCENT = colors.primaryDark;
const INK = colors.textDark;
const SUBDUED = colors.textGray;
const RULE = colors.primaryDark;

const SERIF = "'Lora', Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Page = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  overflow-y: auto;
  background: ${colors.bgMain};
  padding: 32px 20px 64px;

  @media print {
    position: static;
    overflow: visible;
    background: ${colors.white};
    padding: 0;
  }
`;

export const Sheet = styled.div`
  max-width: 820px;
  margin: 0 auto;
  background: ${colors.white};
  box-shadow: 0 8px 32px ${colors.shadowHover};

  @media print {
    box-shadow: none;
    max-width: none;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 20px;
  background: ${colors.gray100};
  border-bottom: 1px solid ${colors.gray300};

  @media print {
    display: none;
  }
`;

export const ToolbarButton = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: 6px;
  font-family: ${SANS};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
  border: 1px solid ${({ $primary }) => ($primary ? ACCENT : colors.gray300)};
  background: ${({ $primary }) => ($primary ? ACCENT : colors.white)};
  color: ${({ $primary }) => ($primary ? colors.white : INK)};

  &:hover:not(:disabled) {
    opacity: 0.88;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const ButtonSpinner = styled.span`
  display: inline-block;
  width: 13px;
  height: 13px;
  border: 2px solid ${colors.textLight};
  border-top-color: ${colors.white};
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

export const ReportContent = styled.div`
  background: ${colors.white};
  color: ${INK};
  font-family: ${SERIF};
  padding: 48px 56px 40px;

  @media print {
    padding: 40px 44px;
  }
`;

/* ---- Header ---- */

export const HeaderRow = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

export const HeaderLogo = styled.img`
  height: 35px;
  width: auto;
  object-fit: contain;
`;

export const HeaderLeft = styled.div`
  text-align: left;
`;

export const DocTitle = styled.h1`
  margin: 0;
  font-family: ${SANS};
  font-size: 23px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: ${ACCENT};
`;

export const DocMeta = styled.div`
  margin-top: 6px;
  font-family: ${SANS};
  font-size: 12px;
  line-height: 1.55;
  color: ${SUBDUED};
`;

export const HeaderRule = styled.div`
  height: 3px;
  background: ${ACCENT};
  margin-top: 14px;
`;

/* ---- Patient info ---- */

export const InfoGrid = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 44px;
  padding: 18px 0 16px;
`;

export const InfoItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 3px 0;
`;

export const InfoItemLabel = styled.span`
  flex: 0 0 124px;
  font-family: ${SANS};
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${SUBDUED};
`;

export const InfoItemValue = styled.span`
  font-family: ${SERIF};
  font-size: 14px;
  color: ${INK};
`;

export const ThinRule = styled.hr`
  border: none;
  border-top: 1px solid ${RULE};
  margin: 0;
`;

/* ---- Document sections ---- */

export const Section = styled.section`
  margin-top: 26px;
`;

export const SectionHeading = styled.h2`
  margin: 0 0 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid ${RULE};
  font-family: ${SANS};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${ACCENT};
`;

export const SectionText = styled.p`
  margin: 0;
  font-family: ${SERIF};
  font-size: 14px;
  line-height: 1.75;
  text-align: justify;
  color: ${INK};
`;

/* ---- Clinical findings ---- */

export const FindingBlock = styled.div`
  & + & {
    margin-top: 14px;
  }
`;

export const FindingLabel = styled.div`
  margin-bottom: 3px;
  font-family: ${SANS};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: ${INK};
`;

export const FindingText = styled.p`
  margin: 0;
  font-family: ${SERIF};
  font-size: 14px;
  line-height: 1.75;
  text-align: justify;
  color: ${INK};
`;

/* ---- Recommendations ---- */

export const RecList = styled.ol`
  margin: 0;
  padding-left: 22px;
  font-family: ${SERIF};
  font-size: 14px;
  line-height: 1.75;
  color: ${INK};

  li {
    margin-bottom: 5px;
  }
`;

/* ---- Disclaimer ---- */

export const DisclaimerText = styled.p`
  margin: 0;
  font-family: ${SERIF};
  font-size: 12px;
  font-style: italic;
  line-height: 1.65;
  color: ${SUBDUED};
`;

/* ---- AI detection data ---- */

export const DataLabel = styled.div`
  margin-bottom: 8px;
  font-family: ${SANS};
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: ${SUBDUED};
`;

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: ${SANS};
  font-size: 12.5px;

  th,
  td {
    padding: 7px 10px;
    text-align: left;
  }

  th {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: ${SUBDUED};
    border-bottom: 1.5px solid ${RULE};
  }

  td {
    color: ${INK};
    border-bottom: 1px solid ${colors.gray200};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  th:nth-child(3),
  td:nth-child(3),
  th:nth-child(4),
  td:nth-child(4) {
    text-align: right;
  }
`;

/* ---- Footer ---- */

export const Footer = styled.footer`
  margin-top: 34px;
  padding-top: 12px;
  border-top: 1px solid ${RULE};
  font-family: ${SANS};
  font-size: 11px;
  text-align: center;
  color: ${SUBDUED};
`;

/* ---- Edit mode ---- */

export const EditTextarea = styled.textarea`
  width: 100%;
  min-height: 520px;
  margin-top: 8px;
  padding: 16px;
  border: 1px solid ${colors.gray300};
  border-radius: 4px;
  background: ${colors.white};
  color: ${INK};
  font-family: "Courier New", Courier, monospace;
  font-size: 13px;
  line-height: 1.6;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: ${ACCENT};
  }
`;

export const EditError = styled.p`
  margin: 0 0 12px;
  padding: 9px 13px;
  border: 1px solid ${colors.error};
  border-radius: 4px;
  font-family: ${SANS};
  font-size: 13px;
  color: ${colors.error};
`;
