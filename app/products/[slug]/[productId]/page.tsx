import Navbar from "../../../navbar";
import Link from "next/link";

type ProductDetail = {
  name: string;
  image: string;
  description: string;
};

const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  "looks7500": {
    name: "Looks7500",
    image: "/products/looks7500.jpg",
    description:
      "Yüksek hassasiyetli optik performans sunan profesyonel cerrahi teleskop modeli.",
  },
  "looks5000": {
    name: "Looks5000",
    image: "/products/placeholder.jpg",
    description:
      "Günlük klinik kullanım için dengeli görüş ve ergonomi sunan cerrahi teleskop modeli.",
  },
  "looks3700": {
    name: "Looks3700",
    image: "/products/placeholder.jpg",
    description:
      "Kompakt yapı ve net görüntü kalitesiyle desteklenen cerrahi teleskop çözümü.",
  },
  "looks3500": {
    name: "Looks3500",
    image: "/products/placeholder.jpg",
    description:
      "Temel klinik ihtiyaçlara uygun, hafif ve kullanışlı optik büyütme sistemi.",
  },
  "looks3000": {
    name: "Looks3000",
    image: "/products/placeholder.jpg",
    description:
      "Uzun süreli kullanımda konfor sağlayan pratik cerrahi teleskop modeli.",
  },
  "looks2500": {
    name: "Looks2500",
    image: "/products/placeholder.jpg",
    description:
      "Hassas çalışma alanları için geliştirilmiş giriş seviyesi optik çözüm.",
  },
  "looks2000": {
    name: "Looks2000",
    image: "/products/placeholder.jpg",
    description:
      "Temel büyütme ihtiyacını karşılayan sade ve işlevsel cerrahi model.",
  },
  "looks1500": {
    name: "Looks1500",
    image: "/products/placeholder.jpg",
    description:
      "Günlük operasyonel kullanım için hafif ve ekonomik teleskop alternatifi.",
  },
  "looks1200": {
    name: "Looks1200",
    image: "/products/placeholder.jpg",
    description:
      "Klinik başlangıç düzeyi ihtiyaçlar için tasarlanmış kompakt optik ürün.",
  },
  "looks900": {
    name: "Looks900",
    image: "/products/placeholder.jpg",
    description:
      "Temel kullanım senaryolarına uygun, sade ve erişilebilir optik sistem.",
  },
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; productId: string }>;
}) {
  const { slug, productId } = await params;
const product = PRODUCT_DETAILS[productId];


  if (!product) {
    return (
      <main className="min-h-screen bg-[#cfe9ff] text-[#0f172a]">
        <Navbar />
        <section className="px-8 md:px-16 lg:px-24 py-24">
          <h1 className="text-3xl font-semibold text-[#6b4f3a]">
            Ürün bulunamadı
          </h1>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#cfe9ff] text-[#0f172a]">
      <Navbar />

      <section className="px-8 md:px-16 lg:px-24 py-24">
        <Link
          href={`/products/${slug}`}
          className="text-sm text-[#6b4f3a] hover:underline"
        >
          ← Kategoriye Dön
        </Link>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-sm">
            <div className="aspect-[4/3] bg-black/5">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-black/50">
              XENOSYS TR / ÜRÜN DETAYI
            </p>

            <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-[#6b4f3a]">
              {product.name}
            </h1>

            <p className="mt-6 text-base md:text-lg text-black/70 leading-relaxed max-w-xl">
              {product.description}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}