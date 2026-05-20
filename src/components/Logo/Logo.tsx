import { useTranslation } from "react-i18next";
import logo from "/logo.png";
import {
  LogoWrapper,
  LogoIcon,
  LogoTextWrapper,
  LogoTitle,
  LogoSubtitle,
} from "./Logo.styles";

interface LogoProps {
  compact?: boolean;
}

function Logo({ compact = false }: LogoProps) {
  const { t } = useTranslation();

  return (
    <LogoWrapper>
      <LogoIcon>
        <img src={logo} alt="Odonto logo" />
      </LogoIcon>
      {!compact && (
        <LogoTextWrapper>
          <LogoTitle>{t("app.name")}</LogoTitle>
          <LogoSubtitle>{t("app.tagline")}</LogoSubtitle>
        </LogoTextWrapper>
      )}
    </LogoWrapper>
  );
}

export default Logo;