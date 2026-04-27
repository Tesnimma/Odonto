import { useTranslation } from "react-i18next";

interface FormattedDateProps {
  date: string;
  format?: "short" | "medium" | "long";
}

function FormattedDate({ date, format = "short" }: FormattedDateProps) {
  const { i18n } = useTranslation();

  const getDateTimeFormatOptions = (
    fmt: "short" | "medium" | "long",
  ): Intl.DateTimeFormatOptions => {
    switch (fmt) {
      case "short":
        return {
          year: "numeric",
          month: "short",
          day: "numeric",
        };
      case "medium":
        return {
          year: "numeric",
          month: "long",
          day: "numeric",
        };
      case "long":
        return {
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "long",
        };
      default:
        return {
          year: "numeric",
          month: "short",
          day: "numeric",
        };
    }
  };

  const formatDate = (dateString: string): string => {
    try {
      const dateObj = new Date(dateString);
      return new Intl.DateTimeFormat(
        i18n.language,
        getDateTimeFormatOptions(format),
      ).format(dateObj);
    } catch {
      return dateString;
    }
  };

  return <>{formatDate(date)}</>;
}

export default FormattedDate;
