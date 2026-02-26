import React from "react";
import { useTranslation } from "react-i18next";
import colors from "../constants/colors";
import typography from "../constants/typography";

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
    <div
      role="group"
      aria-label="Language switcher"
      style={{
        display: "inline-flex",
        background: colors.gray100,
        borderRadius: 9999,
        padding: 4,
        boxShadow: `0 1px 2px ${colors.gray300}`,
      }}
    >
      <button
        onClick={() => change("en")}
        aria-pressed={current === "en"}
        style={{
          border: "none",
          background: current === "en" ? colors.secondary : "transparent",
          color: current === "en" ? "white" : colors.gray800,
          padding: "6px 10px",
          borderRadius: 9999,
          cursor: "pointer",
          fontWeight: typography.fontWeight.semibold,
          marginRight: 4,
        }}
      >
        EN
      </button>

      <button
        onClick={() => change("fr")}
        aria-pressed={current === "fr"}
        style={{
          border: "none",
          background: current === "fr" ? colors.secondary : "transparent",
          color: current === "fr" ? "white" : colors.gray800,
          padding: "6px 10px",
          borderRadius: 9999,
          cursor: "pointer",
          fontWeight: typography.fontWeight.semibold,
        }}
      >
        FR
      </button>
    </div>
  );
}
