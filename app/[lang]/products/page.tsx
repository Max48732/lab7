import { getT } from "@/lib/get-t";
import type { Language } from "@/lib/i18n-config";
import Link from "next/link";

const PRODUCTS = [
  { id: "1", name: "Ноутбук / Laptop", price: 75000, stock: 5 },
  { id: "2", name: "Мышь / Mouse", price: 1500, stock: 1 },
  { id: "3", name: "Монитор / Monitor", price: 32000, stock: 12 },
];

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: Language }>;
}) {
  const { lang } = await params;
  const { t } = await getT("common", lang);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          {t("products.title")}
        </h1>
        <p className="text-gray-500 mt-1">
          {t("products.count", { count: PRODUCTS.length })}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col gap-3"
          >
            <h2 className="font-semibold text-gray-800 text-lg">
              {product.name}
            </h2>
            {/* Интерполяция: цена */}
            <p className="text-blue-600 font-bold">
              {t("product.price", { price: product.price.toLocaleString() })}
            </p>
            {/* Плюрализация: остаток на складе */}
            <p className="text-sm text-gray-500">
              {t("product.inStock", { count: product.stock })}
            </p>
            <Link
              href={`/${lang}/products/${product.id}`}
              className="mt-auto text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {t("products.viewProduct")}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
