"use client";

import { useT } from "@/lib/use-t";
import { Trans } from "react-i18next";
import Link from "next/link";

export function TransWrapper({ lang }: { lang: string }) {
  const { t } = useT("common");

  return (
    <p className="text-gray-700 text-lg">
      <Trans
        i18nKey="home.linkText"
        t={t}
        components={[
          <span key="0" />,
          <Link
            key="1"
            href={`/${lang}/products`}
            className="text-blue-600 underline font-semibold hover:text-blue-800"
          />,
        ]}
      />
    </p>
  );
}
