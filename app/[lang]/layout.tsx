import { LANGUAGES } from "@/lib/i18n-config";
import type { Language } from "@/lib/i18n-config";
import Link from "next/link";

export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (LANGUAGES.includes(rawLang as Language) ? rawLang : "ru") as Language;
  const otherLang = lang === "ru" ? "en" : "ru";

  return (
    <>
      <header className="bg-white shadow-sm">
        <nav className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex gap-6">
            <Link
              href={`/${lang}`}
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              {lang === "ru" ? "Главная" : "Home"}
            </Link>
            <Link
              href={`/${lang}/products`}
              className="text-gray-700 hover:text-blue-600"
            >
              {lang === "ru" ? "Товары" : "Products"}
            </Link>
          </div>
          <Link
            href={`/${otherLang}`}
            className="text-sm border border-gray-300 rounded px-3 py-1 hover:bg-gray-100"
          >
            {lang === "ru" ? "English" : "Русский"}
          </Link>
        </nav>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
    </>
  );
}
