"use client";

import { useT } from "@/lib/use-t";
import { Trans } from "react-i18next";

export function ProductDescription({
  lang,
  name,
}: {
  lang: string;
  name: string;
}) {
  const { t } = useT("common");

  return (
    <p className="text-gray-700">
      <Trans
        i18nKey="product.description"
        t={t}
        values={{ name }}
        components={[
          <span key="0" />,
          <strong key="1" className="text-blue-700 font-bold" />,
        ]}
      />
    </p>
  );
}
