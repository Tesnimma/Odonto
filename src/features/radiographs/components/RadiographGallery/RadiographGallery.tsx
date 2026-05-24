import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useGetRadiographsQuery } from "../../../../redux/api/radiographApi";
import { useClinicRadiographSync } from "../../../../hooks/useClinicRadiographSync";
import RadiographCard from "../RadiographCard/RadiographCard";
import RadiographUploadForm from "../RadiographUploadForm/RadiographUploadForm";
import Modal from "../../../../components/Modal/Modal";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  Wrapper,
  GalleryHeader,
  GalleryTitle,
  Grid,
  LightboxOverlay,
  LightboxImage,
  LightboxClose,
  EmptyText,
} from "./RadiographGallery.styles";
import type { Radiograph } from "../../../../types/radiograph.types";

interface RadiographGalleryProps {
  patientId: number;
  patientName: string;
  selectedRadiographId?: number;
  onSelect?: (radiograph: Radiograph) => void;
}

function RadiographGallery({
  patientId,
  patientName,
  selectedRadiographId,
  onSelect,
}: RadiographGalleryProps) {
  const { t } = useTranslation();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  useClinicRadiographSync();

  const { data, refetch } = useGetRadiographsQuery({
    patientId: patientId,
    perPage: 50,
  });
  const radiographs = data?.data ?? [];

  const handleSuccess = () => {
    setUploadOpen(false);
    refetch();
  };

  return (
    <Wrapper>
      <GalleryHeader>
        <GalleryTitle>
          {t("radiographs.gallery.title")} ({radiographs.length})
        </GalleryTitle>
        <CustomButton
          fullWidth={false}
          size="sm"
          onClick={() => setUploadOpen(true)}
        >
          <Plus size={14} /> {t("radiographs.gallery.upload")}
        </CustomButton>
      </GalleryHeader>

      {radiographs.length === 0 ? (
        <EmptyText>{t("radiographs.gallery.empty")}</EmptyText>
      ) : (
        <Grid>
          {radiographs.map((r) => (
            <RadiographCard
              key={r.id}
              radiograph={r}
              onDeleted={refetch}
              onZoom={setLightboxUrl}
              isSelected={r.id === selectedRadiographId}
              onSelect={onSelect ? () => onSelect(r) : undefined}
            />
          ))}
        </Grid>
      )}

      {/* Upload modal */}
      <Modal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title={t("radiographs.form.uploadTitle")}
      >
        <RadiographUploadForm
          defaultPatientId={patientId}
          defaultPatientName={patientName}
          onSuccess={handleSuccess}
          onCancel={() => setUploadOpen(false)}
        />
      </Modal>

      {/* Lightbox */}
      {lightboxUrl && (
        <LightboxOverlay onClick={() => setLightboxUrl(null)}>
          <LightboxClose onClick={() => setLightboxUrl(null)}>
            <X size={24} />
          </LightboxClose>
          <LightboxImage
            src={lightboxUrl}
            alt="radiograph"
            onClick={(e) => e.stopPropagation()}
          />
        </LightboxOverlay>
      )}
    </Wrapper>
  );
}

export default RadiographGallery;
