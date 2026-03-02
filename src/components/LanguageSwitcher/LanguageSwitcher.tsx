import { useTranslation } from "react-i18next";
import { Button, Wrapper } from "./LanguageSwitcher.styles";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const current = (i18n.language || "en").split("-")[0];

  const change = (lng: string) => {
    void i18n.changeLanguage(lng);
    try {
      localStorage.setItem("i18nextLng", lng);
    } catch {}
  };

  return (
    <Wrapper role="group" aria-label="Language switcher">
      <Button
        onClick={() => change("en")}
        aria-pressed={current === "en"}
        $active={current === "en"}
      >
        EN
      </Button>

      <Button
        onClick={() => change("fr")}
        aria-pressed={current === "fr"}
        $active={current === "fr"}
      >
        FR
      </Button>
    </Wrapper>
  );
}