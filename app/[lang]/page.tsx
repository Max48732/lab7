import { getT } from "@/lib/get-t";
import type { Language } from "@/lib/i18n-config";
import Link from "next/link";
import { Trans } from "react-i18next";
import { TransWrapper } from "./TransWrapper";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Language }>;
}) {
  const { lang } = await params;
  const { t } = await getT("common", lang);

  const userName = "Студент";
  const itemCounts = [1, 3, 11, 21];

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl shadow p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {t("home.title", { name: userName })}
        </h1>
        <p className="text-gray-600">{t("home.description")}</p>
      </section>

      <section className="bg-blue-50 rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          {lang === "ru"
            ? "Trans — встраивание React-элементов"
            : "Trans — embedding React elements"}
        </h2>
        <TransWrapper lang={lang} />
      </section>

      <section className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          {lang === "ru"
            ? "Плюрализация (pluralization)"
            : "Pluralization"}
        </h2>
        <ul className="space-y-2">
          {itemCounts.map((count) => (
            <li key={count} className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                {count}
              </span>
              <span className="text-gray-700">
                {t("home.itemCount", { count })}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Link
        href={`/${lang}/products`}
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        {lang === "ru" ? "Перейти к товарам →" : "Go to products →"}
      </Link>
    </div>
  );
}
