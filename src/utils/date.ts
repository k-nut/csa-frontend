export const toZonedDateTime = (input: string) => {
  const timeZone = Temporal.Now.timeZoneId();
  if (/(?:Z|[+-]\d{2}:\d{2})$/i.test(input)) {
    return Temporal.Instant.from(input).toZonedDateTimeISO(timeZone);
  }
  return Temporal.PlainDateTime.from(input).toZonedDateTime(timeZone);
};

export const toPlainDate = (input: string | Date) => {
  if (input instanceof Date) {
    return Temporal.Instant.fromEpochMilliseconds(input.getTime())
      .toZonedDateTimeISO(Temporal.Now.timeZoneId())
      .toPlainDate();
  }
  return toZonedDateTime(input).toPlainDate();
};

export const plainDateToDate = (input: Temporal.PlainDate) =>
  new Date(input.toZonedDateTime(Temporal.Now.timeZoneId()).epochMilliseconds);

export const toEpochMs = (input: string) =>
  toZonedDateTime(input).epochMilliseconds;

const pad = (value: number, length: number) =>
  String(value).padStart(length, "0");

export const formatDate = (input: string | Date) => {
  const date = toPlainDate(input);
  return `${pad(date.day, 2)}.${pad(date.month, 2)}.${pad(date.year, 4)}`;
};

export const formatDateWithMonth = (input: string | Date) => {
  const date = toPlainDate(input);
  return date.toLocaleString("de-DE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatMonthYear = (input: string | Date) => {
  const date = toPlainDate(input);
  return date.toLocaleString("de-DE", { month: "short", year: "2-digit" });
};
