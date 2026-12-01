"use client";

import { useTranslations } from "next-intl";

export {
  Empty,
  Notice,
  Panel,
  Pill,
  ViewLink,
  field,
  primary,
  secondary,
} from "../shared/TransportUI";

export function useAttendantText() {
  return useTranslations("AttendantDashboard");
}
