import type {
  BoundingBox,
  Finding,
  ToothRegion,
} from "../../../types/diagnosis.types";

const TEETH_BY_REGION: Record<ToothRegion, string[]> = {
  upperRight: ["18", "17", "16", "15", "14", "13", "12", "11"],
  upperLeft: ["21", "22", "23", "24", "25", "26", "27", "28"],
  lowerRight: ["48", "47", "46", "45", "44", "43", "42", "41"],
  lowerLeft: ["31", "32", "33", "34", "35", "36", "37", "38"],
};

export function estimateTooth(
  bbox: BoundingBox,
  imageWidth: number,
  imageHeight: number,
): { number: string; region: ToothRegion } {
  const centerX = bbox.x + bbox.width / 2;
  const centerY = bbox.y + bbox.height / 2;
  const isUpper = centerY < imageHeight / 2;
  const isImageLeft = centerX < imageWidth / 2;

  // FDI notation: patient's right appears on the image's left side.
  const region: ToothRegion = isUpper
    ? isImageLeft
      ? "upperRight"
      : "upperLeft"
    : isImageLeft
      ? "lowerRight"
      : "lowerLeft";

  const halfWidth = imageWidth / 2;
  const xWithinHalf = isImageLeft ? centerX : centerX - halfWidth;
  const positionInHalf = Math.min(0.999, Math.max(0, xWithinHalf / halfWidth));
  const toothIndex = Math.min(7, Math.floor(positionInHalf * 8));

  return {
    number: TEETH_BY_REGION[region][toothIndex],
    region,
  };
}

export function enrichFindingsWithTeeth(
  findings: Finding[],
  imageWidth: number,
  imageHeight: number,
): Finding[] {
  if (!imageWidth || !imageHeight) return findings;
  return findings.map((f) => {
    const t = estimateTooth(f.bbox, imageWidth, imageHeight);
    return { ...f, toothNumber: t.number, toothRegion: t.region };
  });
}
