import type { BadgeVariant } from "../../components/Badge/Badge.styles";


export const RADIOGRAPH_IMAGE_TYPES = [
  "panoramic",
  "bitewing",
  "periapical",
  "cephalometric",
] as const;

export type RadiographImageType = (typeof RADIOGRAPH_IMAGE_TYPES)[number];

export const RADIOGRAPH_STATUSES = [
  "pending",
  "analyzing",
  "analyzed",
  "failed",
] as const;

export type RadiographStatus = (typeof RADIOGRAPH_STATUSES)[number];

export const RADIOGRAPH_STATUS_VARIANT: Record<RadiographStatus, BadgeVariant> = {
  pending: "warning",
  analyzing: "primary",
  analyzed: "success",
  failed: "error",
};