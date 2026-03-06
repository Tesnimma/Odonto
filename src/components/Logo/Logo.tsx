import { useTranslation } from "react-i18next";
import toothIcon from "/tooth.svg";
import {
  LogoWrapper,
  LogoIcon,
  LogoTextWrapper,
  LogoTitle,
  LogoSubtitle,
} from "./Logo.styles";

function Logo() {
  const { t } = useTranslation();

  return (
    <LogoWrapper>
      <LogoIcon>
        <img src={toothIcon} alt="Odonto logo" />
      </LogoIcon>
      <LogoTextWrapper>
        <LogoTitle>{t("app.name")}</LogoTitle>
        <LogoSubtitle>{t("app.tagline")}</LogoSubtitle>
      </LogoTextWrapper>
    </LogoWrapper>
  );
}

export default Logo;