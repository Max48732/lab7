import { getT } from "@/lib/get-t";
import type { Language } from "@/lib/i18n-config";
import Link from "next/link";
import { ProductDescription } from "./ProductDescription";

const PRODUCTS: Record<
  string,
  { name: string; price: number; stock: number }
> = {
  "1": { name: "Ноутбук / Laptop", price: 75000, stock: 5 },
  "2": { name: "Мышь / Mouse", price: 1500, stock: 1 },
  "3": { name: "Монитор / Monitor", price: 32000, stock: 12 },
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ lang: Language; id: string }>;
}) {
  const { lang, id } = await params;
  const { t } = await getT("common", lang);
  const product = PRODUCTS[id];

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-gray-400">Product not found</p>
        <Link href={`/${lang}/products`} className="text-blue-600 underline mt-4 block">
          {t("product.back")}
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-8 space-y-6">
      <Link href={`/${lang}/products`} className="text-blue-600 hover:underline">
        {t("product.back")}
      </Link>

      <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>

      {/* Интерполяция */}
      <p className="text-2xl font-bold text-blue-600">
        {t("product.price", { price: product.price.toLocaleString() })}
      </p>

      {/* Плюрализация */}
      <p className="text-gray-600">
        {t("product.inStock", { count: product.stock })}
      </p>

      {/* Trans: продвинутая интерполяция с разметкой */}
      <div className="bg-gray-50 rounded-lg p-4">
        <ProductDescription lang={lang} name={product.name} />
      </div>

      <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
        {t("product.addToCart")}
      </button>
    </div>
  );
}
