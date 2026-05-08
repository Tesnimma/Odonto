import { useState } from "react";
import { Trash2, ZoomIn } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Radiograph } from "../../../../types/radiograph.types";
import Badge from "../../../../components/Badge/Badge";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";

import { useDeleteRadiographMutation } from "../../../../redux/api/radiographApi";
import {
  Card,
  ImageWrapper,
  RadioImage,
  ImageOverlay,
  ZoomIcon,
  CardBody,
  CardTop,
  DateText,
  DeleteBtn,
  ImageTypeText,
} from "./RadiographCard.styles";
import { RADIOGRAPH_STATUS_VARIANT } from "../../../../config/enums/radiograph.enum";
import { getLocale } from "../../../../utils/strings";
import CustomButton from "../../../../components/CustomButton/CustomButton";

interface RadiographCardProps {
  radiograph: Radiograph;
  onDeleted: () => void;
  onZoom: (imageUrl: string) => void;
  isSelected?: boolean;
  onSelect?: () => void;
}

function RadiographCard({
  radiograph,
  onDeleted,
  onZoom,
  isSelected,
  onSelect,
}: RadiographCardProps) {
  const { t, i18n } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteRadiograph, { isLoading: isDeleting }] =
    useDeleteRadiographMutation();

  const formattedDate = new Date(radiograph.createdAt).toLocaleDateString(
    getLocale(i18n.language),
    { year: "numeric", month: "short", day: "numeric" },
  );

  const handleDelete = async () => {
    await deleteRadiograph(radiograph.id).unwrap();
    setConfirmOpen(false);
    onDeleted();
  };

  return (
    <>
      <Card $isSelected={isSelected}>
        <ImageWrapper onClick={() => onZoom(radiograph.imageUrl)}>
          <RadioImage src={radiograph.imageUrl} alt={radiograph.imageType} />
          <ImageOverlay>
            <ZoomIcon>
              <ZoomIn size={28} />
            </ZoomIcon>
          </ImageOverlay>
        </ImageWrapper>

        <CardBody>
          <CardTop>
            <Badge
              label={t(`radiographs.status.${radiograph.status}`)}
              variant={RADIOGRAPH_STATUS_VARIANT[radiograph.status]}
            />
            <DeleteBtn
              onClick={() => setConfirmOpen(true)}
              aria-label="Delete radiograph"
            >
              <Trash2 size={13} />
            </DeleteBtn>
          </CardTop>
          <ImageTypeText>
            {t(`radiographs.imageType.${radiograph.imageType}`)}
          </ImageTypeText>
          <DateText>{formattedDate}</DateText>
          {onSelect && (
            <CustomButton size="sm" fullWidth onClick={onSelect}>
              {t("radiographs.viewDiagnosis")}
            </CustomButton>
          )}
        </CardBody>
      </Card>

      <ConfirmModal
        isOpen={confirmOpen}
        title={t("radiographs.deleteTitle")}
        message={t("radiographs.deleteMessage")}
        confirmText={t("radiographs.deleteConfirm")}
        cancelText={t("radiographs.deleteCancel")}
        loading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

export default RadiographCard;
