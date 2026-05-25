import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Patient } from "../../../../types/patient.types";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import RadiographGallery from "../../../radiographs/components/RadiographGallery/RadiographGallery";
import AIDiagnosisTab from "../../../AIDiagnosisTab/AIDiagnosisTab";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import {
  Wrapper,
  Tabs,
  Tab,
  TabContent,
  InfoGrid,
  InfoItem,
  InfoLabel,
  InfoValue,
  SectionTitle,
  TagList,
  Tag,
  NoneText,
  Footer,
} from "./PatientDetail.styles";
import type { DetailTab } from "../../../../types/ui.types";
import { getLocale } from "../../../../utils/strings";
import { getAgeFromDateOfBirth } from "../../../../utils/helpers/date";
import type { Radiograph } from "../../../../types/radiograph.types";
import { useGetRadiographsQuery } from "../../../../redux/api/radiographApi";
import { useRole } from "../../../../hooks/useRole";

interface PatientDetailProps {
  patient: Patient;
  onEdit: () => void;
  initialTab?: DetailTab;
}

function PatientDetail({ patient, onEdit, initialTab }: PatientDetailProps) {
  const { t, i18n } = useTranslation();
  const { isDentist } = useRole();
  const tabs: { id: DetailTab; label: string }[] = [
    { id: "overview", label: t("patients.detail.tabOverview") },
    { id: "radiographs", label: t("patients.detail.tabRadiographs") },
    ...(isDentist
      ? [{ id: "diagnosis" as DetailTab, label: t("patients.detail.tabDiagnosis") }]
      : []),
  ];
  const [activeTab, setActiveTab] = useState<DetailTab>(() => {
    const requested = initialTab ?? "overview";
    return tabs.some((tab) => tab.id === requested) ? requested : "overview";
  });
  const [selectedRadiograph, setSelectedRadiograph] =
    useState<Radiograph | null>(null);
  const { data: radiographsData, isLoading: isRadiographsLoading } =
    useGetRadiographsQuery({
      patientId: patient.id,
      perPage: 50,
    });
  const radiographs = radiographsData?.data ?? [];
  const diagnosisRadiograph =
    radiographs.find((radiograph) => radiograph.id === selectedRadiograph?.id) ??
    radiographs[0] ??
    null;

  const age = getAgeFromDateOfBirth(patient.dateOfBirth);
  const handleSelectRadiograph = (radiograph: Radiograph) => {
    setSelectedRadiograph(radiograph);
    if (isDentist) setActiveTab("diagnosis");
  };

  const formattedDob = patient.dateOfBirth
    ? new Date(patient.dateOfBirth).toLocaleDateString(
        getLocale(i18n.language),
        { year: "numeric", month: "long", day: "numeric" },
      )
    : "—";

  const { smoker, pregnant, allergies, medications, chronicDiseases } =
    patient.medicalHistory;

  return (
    <Wrapper>
      <Tabs>
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Tab>
        ))}
      </Tabs>

      {activeTab === "overview" && (
        <TabContent>
          {/* Personal info */}
          <InfoGrid>
            <InfoItem>
              <InfoLabel>{t("patients.detail.fullName")}</InfoLabel>
              <InfoValue>{patient.fullName}</InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>{t("patients.detail.dateOfBirth")}</InfoLabel>
              <InfoValue>
                {formattedDob}
                {age !== null && (
                  <>
                    {" "}
                    &mdash; {age} {t("patients.detail.yearsOld")}
                  </>
                )}
              </InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>{t("patients.detail.email")}</InfoLabel>
              <InfoValue>{patient.email}</InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>{t("patients.detail.phone")}</InfoLabel>
              <InfoValue>{patient.phone}</InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>{t("patients.detail.address")}</InfoLabel>
              <InfoValue>{patient.address}</InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>{t("patients.detail.bloodType")}</InfoLabel>
              <InfoValue>{patient.bloodType}</InfoValue>
            </InfoItem>
          </InfoGrid>

          {/* Medical history */}
          <div>
            <SectionTitle>{t("patients.detail.medicalHistory")}</SectionTitle>
            <InfoGrid>
              <InfoItem>
                <InfoLabel>{t("patients.detail.smoker")}</InfoLabel>
                <InfoValue>
                  {smoker ? t("patients.detail.yes") : t("patients.detail.no")}
                </InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>{t("patients.detail.pregnant")}</InfoLabel>
                <InfoValue>
                  {pregnant
                    ? t("patients.detail.yes")
                    : t("patients.detail.no")}
                </InfoValue>
              </InfoItem>
            </InfoGrid>
          </div>

          <InfoItem>
            <InfoLabel>{t("patients.detail.allergies")}</InfoLabel>
            {allergies.length > 0 ? (
              <TagList>
                {allergies.map((a) => (
                  <Tag key={a}>{a}</Tag>
                ))}
              </TagList>
            ) : (
              <NoneText>{t("patients.detail.none")}</NoneText>
            )}
          </InfoItem>

          <InfoItem>
            <InfoLabel>{t("patients.detail.medications")}</InfoLabel>
            {medications.length > 0 ? (
              <TagList>
                {medications.map((m) => (
                  <Tag key={m}>{m}</Tag>
                ))}
              </TagList>
            ) : (
              <NoneText>{t("patients.detail.none")}</NoneText>
            )}
          </InfoItem>

          <InfoItem>
            <InfoLabel>{t("patients.detail.chronicDiseases")}</InfoLabel>
            {chronicDiseases.length > 0 ? (
              <TagList>
                {chronicDiseases.map((c) => (
                  <Tag key={c}>{c}</Tag>
                ))}
              </TagList>
            ) : (
              <NoneText>{t("patients.detail.none")}</NoneText>
            )}
          </InfoItem>

          <Footer>
            <CustomButton
              variant="primary"
              size="md"
              fullWidth={false}
              onClick={onEdit}
            >
              {t("patients.detail.edit")}
            </CustomButton>
          </Footer>
        </TabContent>
      )}

      {activeTab === "radiographs" && (
        <TabContent>
          <RadiographGallery
            patientId={patient.id}
            patientName={patient.fullName}
            selectedRadiographId={selectedRadiograph?.id}
            onSelect={handleSelectRadiograph}
          />
        </TabContent>
      )}

      {activeTab === "diagnosis" && (
        <TabContent>
          {!isRadiographsLoading && radiographs.length === 0 ? (
            <EmptyState
              icon=""
              message={t("diagnosis.noRadiographsUploaded")}
            />
          ) : (
            <AIDiagnosisTab
              diagnosisId={diagnosisRadiograph?.diagnosisId}
              imageUrl={diagnosisRadiograph?.imageUrl}
            />
          )}
        </TabContent>
      )}
    </Wrapper>
  );
}

export default PatientDetail;
