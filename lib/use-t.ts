'use client';

import { useTranslation } from "react-i18next";
import type { FlatNamespace, KeyPrefix } from "i18next";
import type { FallbackNs } from "react-i18next";
import { DEFAULT_NS } from "./settings";

export function useT(
  ns: string = DEFAULT_NS,
  options?: { keyPrefix?: KeyPrefix<FallbackNs<FlatNamespace>> }
) {
  const { t } = useTranslation(ns, options);
  return t;
}