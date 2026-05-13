import { useTranslation } from "react-i18next";
import {
  BrandPanel,
  BrandLogo,
  BrandContent,
  BrandHeadline,
  BrandTagline,
  FeatureList,
  FeatureItem,
  FeatureCheck,
  BrandFooter,
} from "./AuthLayout.styles";

function AuthBrandPanel() {
  const { t } = useTranslation();

  return (
    <BrandPanel>
      <BrandLogo src="/odonto_logo.png" alt={t("app.name")} />
      <BrandContent>
        <BrandHeadline>{t("auth.brandHeadline")}</BrandHeadline>
        <BrandTagline>{t("app.subtitle")}</BrandTagline>
        <FeatureList>
          <FeatureItem>
            <FeatureCheck>✓</FeatureCheck>
            {t("auth.brandFeature1")}
          </FeatureItem>
          <FeatureItem>
            <FeatureCheck>✓</FeatureCheck>
            {t("auth.brandFeature2")}
          </FeatureItem>
          <FeatureItem>
            <FeatureCheck>✓</FeatureCheck>
            {t("auth.brandFeature3")}
          </FeatureItem>
        </FeatureList>
      </BrandContent>
      <BrandFooter>
        © {new Date().getFullYear()} {t("app.name")}
      </BrandFooter>
    </BrandPanel>
  );
}

export default AuthBrandPanel;
