import { Pencil, Trash2, FileText, Download, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";
import DentalReport from "../../../../components/Report/DentalReport";
import { useAuth } from "../../../../context/AuthContext";
import { useDeletePatientMutation } from "../../../../redux/api/patientApi";
import { useLazyGetReportsByPatientQuery } from "../../../../redux/api/reportApi";
import type { Patient } from "../../../../types/patient.types";
import type { ReportData } from "../../../../types/report.types";
import { getAgeFromDateOfBirth } from "../../../../utils/helpers/date";
import { getLocale, truncate } from "../../../../utils/strings";
import {
  Actions,
  IconButton,
  NotesText,
  PrimaryText,
  ReportErrorBanner,
  ReportErrorDismiss,
  ReportIconGroup,
  SecondaryText,
  SpinnerIcon,
  Table,
  TableWrapper,
  TBody,
  THead,
  TLine,
  TRow,
  TTitle,
  MobileList,
  MobileItem,
  MobileRow,
  MobileName,
  MobileSub,
} from "./PatientTable.styles";

type ReportMode = "view" | "download";

interface PatientTableProps {
  patients: Patient[];
  onView: (patient: Patient) => void;
  onEdit: (patient: Patient) => void;
}

function PatientTable({ patients, onView, onEdit }: PatientTableProps) {
  const { t, i18n } = useTranslation();
  const { user: currentUser } = useAuth();
  const [patientToDelete, setPatientToDelete] = useState<Patient | null>(null);
  const [deletePatient, { isLoading }] = useDeletePatientMutation();

  const [triggerReports] = useLazyGetReportsByPatientQuery();
  const [busy, setBusy] = useState<{ id: number; mode: ReportMode } | null>(
    null,
  );
  const [activeReport, setActiveReport] = useState<{
    data: ReportData;
    autoDownload: boolean;
  } | null>(null);
  const [reportError, setReportError] = useState<string | null>(null);

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString(getLocale(i18n.language), {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  async function handleConfirmDelete() {
    if (!patientToDelete) return;

    await deletePatient(patientToDelete.id);
    setPatientToDelete(null);
  }

  async function handleOpenReport(patient: Patient, mode: ReportMode) {
    if (busy) return;
    setReportError(null);
    setBusy({ id: patient.id, mode });
    try {
      const reports = await triggerReports(patient.id).unwrap();
      const latest = [...reports].sort(
        (a, b) =>
          new Date(b.generated_at).getTime() -
          new Date(a.generated_at).getTime(),
      )[0];
      if (!latest) {
        setReportError(
          t("patients.table.noReport", { name: patient.fullName }),
        );
        return;
      }

      // GET /reports omits the derived patient/dentist fields, so rebuild a
      // full ReportData from the table's patient row and the logged-in user.
      const reportData = {
        ...latest,
        report_id: latest.id,
        radiograph_ids: latest.radiographs?.map((r) => r.id) ?? [],
        detections: latest.detections ?? [],
        patient: {
          name: patient.fullName,
          dob: patient.dateOfBirth,
          id: `PT-${String(patient.id).padStart(5, "0")}`,
        },
        dentist: {
          name: currentUser
            ? `${currentUser.firstName} ${currentUser.lastName}`
            : "",
        },
      };

      setActiveReport({ data: reportData, autoDownload: mode === "download" });
    } catch {
      setReportError(t("patients.table.reportError"));
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      {reportError && (
        <ReportErrorBanner role="alert">
          <span>{reportError}</span>
          <ReportErrorDismiss
            aria-label={t("patients.table.dismiss")}
            onClick={() => setReportError(null)}
          >
            <X size={16} />
          </ReportErrorDismiss>
        </ReportErrorBanner>
      )}

      <TableWrapper>
        <Table>
          <THead>
            <tr>
              <TTitle>{t("patients.table.name")}</TTitle>
              <TTitle>{t("patients.table.contact")}</TTitle>
              <TTitle>{t("patients.table.age")}</TTitle>
              <TTitle>{t("patients.table.bloodType")}</TTitle>
              <TTitle>{t("patients.table.allergies")}</TTitle>
              <TTitle>{t("patients.table.report")}</TTitle>
              <TTitle>{t("patients.table.actions")}</TTitle>
            </tr>
          </THead>
          <TBody>
            {patients.map((patient) => {
              const age = getAgeFromDateOfBirth(patient.dateOfBirth);
              const allergiesText =
                patient.medicalHistory.allergies.length > 0
                  ? patient.medicalHistory.allergies.join(", ")
                  : t("patients.none");

              return (
                <TLine key={patient.id} onClick={() => onView(patient)}>
                  <TRow>
                    <PrimaryText>{patient.fullName}</PrimaryText>
                    <SecondaryText>{formatDate(patient.dateOfBirth)}</SecondaryText>
                  </TRow>
                  <TRow>
                    <PrimaryText>{patient.email || "—"}</PrimaryText>
                    <SecondaryText>{patient.phone || "—"}</SecondaryText>
                  </TRow>
                  <TRow>{age ?? "—"}</TRow>
                  <TRow>{patient.bloodType || "—"}</TRow>
                  <TRow>
                    <NotesText>{truncate(allergiesText, 48) || "—"}</NotesText>
                  </TRow>
                  <TRow>
                    <ReportIconGroup
                      onClick={(event) => event.stopPropagation()}
                    >
                      <IconButton
                        $secondary={patient.hasReport}
                        $muted={!patient.hasReport}
                        aria-label={
                          patient.hasReport
                            ? t("patients.table.viewReport", {
                                name: patient.fullName,
                              })
                            : t("patients.table.noReportShort", {
                                name: patient.fullName,
                              })
                        }
                        disabled={!patient.hasReport || busy !== null}
                        onClick={() => handleOpenReport(patient, "view")}
                      >
                        {busy?.id === patient.id && busy.mode === "view" ? (
                          <SpinnerIcon size={14} />
                        ) : (
                          <FileText size={14} />
                        )}
                      </IconButton>
                      <IconButton
                        $secondary={patient.hasReport}
                        $muted={!patient.hasReport}
                        aria-label={
                          patient.hasReport
                            ? t("patients.table.downloadReport", {
                                name: patient.fullName,
                              })
                            : t("patients.table.noReportShort", {
                                name: patient.fullName,
                              })
                        }
                        disabled={!patient.hasReport || busy !== null}
                        onClick={() =>
                          handleOpenReport(patient, "download")
                        }
                      >
                        {busy?.id === patient.id &&
                        busy.mode === "download" ? (
                          <SpinnerIcon size={14} />
                        ) : (
                          <Download size={14} />
                        )}
                      </IconButton>
                    </ReportIconGroup>
                  </TRow>
                  <TRow>
                    <Actions onClick={(event) => event.stopPropagation()}>
                      <IconButton
                        aria-label={t("patients.table.editPatient", {
                          name: patient.fullName,
                        })}
                        onClick={() => onEdit(patient)}
                      >
                        <Pencil size={14} />
                      </IconButton>
                      <IconButton
                        $danger
                        aria-label={t("patients.table.deletePatient", {
                          name: patient.fullName,
                        })}
                        onClick={() => setPatientToDelete(patient)}
                      >
                        <Trash2 size={14} />
                      </IconButton>
                    </Actions>
                  </TRow>
                </TLine>
              );
            })}
          </TBody>
        </Table>
      </TableWrapper>

      <MobileList>
        {patients.map((patient) => {
          const age = getAgeFromDateOfBirth(patient.dateOfBirth);
          return (
            <MobileItem key={patient.id}>
              <MobileRow type="button" onClick={() => onView(patient)}>
                <MobileName>{patient.fullName}</MobileName>
                <MobileSub>
                  {t("patients.table.age")}: {age ?? "—"}
                </MobileSub>
              </MobileRow>
            </MobileItem>
          );
        })}
      </MobileList>

      <ConfirmModal
        isOpen={patientToDelete !== null}
        title={t("patients.deleteTitle")}
        message={t("patients.deleteMessage", {
          name: patientToDelete?.fullName ?? "",
        })}
        confirmText={t("patients.deleteConfirm")}
        cancelText={t("patients.deleteCancel")}
        loading={isLoading}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPatientToDelete(null)}
      />

      {activeReport && (
        <DentalReport
          data={activeReport.data}
          autoDownload={activeReport.autoDownload}
          onClose={() => setActiveReport(null)}
        />
      )}
    </>
  );
}

export default PatientTable;
