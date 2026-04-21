import { useState } from "react";
import { Bell, Building2, UserRound, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import AssistantsSettings from "../../components/AssistantsSettings/AssistantsSettings";
import ClinicSettings from "../../components/ClinicSettings/ClinicSettings";
import ProfileSettings from "../../components/ProfileSettings/ProfileSettings";
import useAvailabilityDraft from "../../hooks/useAvailabilityDraft";
import PageHeader from "../../components/PageHeader/PageHeader";
import { ClinicSectionTitle } from "../../components/ClinicSettings/ClinicSettings.styles";
import {
  ContentCard,
  PageWrapper,
  TabButton,
  Tabs,
} from "./SettingsPage.styles";

type SettingsTab = "profile" | "clinic" | "notifications" | "assistants";

function SettingsPage() {
  const { t } = useTranslation();
  const availabilityDraft = useAvailabilityDraft();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const tabItems = [
    {
      key: "profile" as const,
      label: t("settings.tabs.profile"),
      icon: <UserRound size={18} />,
    },
    {
      key: "clinic" as const,
      label: t("settings.tabs.clinic"),
      icon: <Building2 size={18} />,
    },
    {
      key: "notifications" as const,
      label: t("settings.tabs.notifications"),
      icon: <Bell size={18} />,
    },
    {
      key: "assistants" as const,
      label: t("settings.tabs.assistants"),
      icon: <Users size={18} />,
    },
  ];

  return (
    <PageWrapper>
      <PageHeader
        title={t("settings.title")}
        subtitle={t("settings.subtitle")}
      />

      <Tabs>
        {tabItems.map((tab) => (
          <TabButton
            key={tab.key}
            type="button"
            $active={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon}
            {tab.label}
          </TabButton>
        ))}
      </Tabs>

      <ContentCard $plain={activeTab === "profile"}>
        {activeTab === "profile" && <ProfileSettings />}
        {activeTab === "clinic" && <ClinicSettings {...availabilityDraft} />}
        {activeTab === "assistants" && <AssistantsSettings />}
        {activeTab !== "profile" &&
          activeTab !== "clinic" &&
          activeTab !== "assistants" && (
            <ClinicSectionTitle>{t(`settings.${activeTab}.title`)}</ClinicSectionTitle>
        )}
      </ContentCard>
    </PageWrapper>
  );
}

export default SettingsPage;
