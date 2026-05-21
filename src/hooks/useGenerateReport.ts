import { useCallback } from "react";
import { useGenerateReportMutation } from "../redux/api/reportApi";
import type {
  GenerateReportPayload,
  ReportData,
} from "../types/report.types";

interface UseGenerateReportResult {
  generate: (payload: GenerateReportPayload) => Promise<ReportData>;
  data: ReportData | undefined;
  loading: boolean;
  error: unknown;
  reset: () => void;
}

function useGenerateReport(): UseGenerateReportResult {
  const [trigger, { data, isLoading, error, reset }] =
    useGenerateReportMutation();

  const generate = useCallback(
    (payload: GenerateReportPayload) => trigger(payload).unwrap(),
    [trigger],
  );

  return {
    generate,
    data,
    loading: isLoading,
    error,
    reset,
  };
}

export default useGenerateReport;
