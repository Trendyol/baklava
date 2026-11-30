export const FIRST_MONTH_INDEX = 0;
export const LAST_MONTH_INDEX = 11;
export const ARABIC_WEEKDAY_LABELS = [
  "أحد",
  "إثنين",
  "ثلاثاء",
  "أربعاء",
  "خميس",
  "جمعة",
  "سبت",
] as const;

export enum CALENDAR_VIEWS {
  DAYS = "days",
  MONTHS = "months",
  YEARS = "years",
}

export enum CALENDAR_TYPES {
  SINGLE = "single",
  MULTIPLE = "multiple",
  RANGE = "range",
}
