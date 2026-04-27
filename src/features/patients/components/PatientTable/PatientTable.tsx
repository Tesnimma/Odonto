import { Pencil, Trash2, FileText, Download } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";
import { useDeletePatientMutation } from "../../../../redux/api/patientApi";
import type { Patient } from "../../../../types/patient.types";
import { getAgeFromDateOfBirth } from "../../../../utils/helpers/date";
import { getLocale, truncate } from "../../../../utils/strings";
import {
  Actions,
  IconButton,
  NotesText,
  PrimaryText,
  ReportIconGroup,
  SecondaryText,
  Table,
  TableWrapper,
  TBody,
  THead,
  TLine,
  TRow,
  TTitle,
} from "./PatientTable.styles";

interface PatientTableProps {
  patients: Patient[];
  onView: (patient: Patient) => void;
  onEdit: (patient: Patient) => void;
}

function PatientTable({ patients, onView, onEdit }: PatientTableProps) {
  const { t, i18n } = useTranslation();
  const [patientToDelete, setPatientToDelete] = useState<Patient | null>(null);
  const [deletePatient, { isLoading }] = useDeletePatientMutation();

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

  return (
    <>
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
                    <ReportIconGroup>
                      <FileText size={16} />
                      <Download size={16} />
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
    </>
  );
}

export default PatientTable;
