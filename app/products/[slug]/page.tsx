// app/products/[slug]/page.tsx
import Navbar from "../../navbar";
import Link from "next/link";


type Product = {
  id: string;
  name: string;
  image: string;
  description?: string;
};

const CATEGORY_TITLE: Record<string, string> = {
  "surgical-telescopes": "Cerrahi Teleskoplar",
  "frames-loupes": "Çerçeve & Loop Sistemleri",
  accessories: "Aksesuarlar",
};

const PRODUCTS_10: Product[] = [
  {
    id: "looks7500",
    name: "Looks7500",
    image: "/products/looks7500.jpg",
    description: "Yüksek hassasiyetli optik performans sunan profesyonel cerrahi teleskop modeli.",
  },
  {
    id: "looks5000",
    name: "Looks5000",
    image: "/products/placeholder.jpg",
    description: "Günlük klinik kullanım için dengeli görüş ve ergonomi sunan cerrahi teleskop modeli.",
  },
  {
    id: "looks3700",
    name: "Looks3700",
    image: "/products/placeholder.jpg",
    description: "Kompakt yapı ve net görüntü kalitesiyle desteklenen cerrahi teleskop çözümü.",
  },
  {
    id: "looks3500",
    name: "Looks3500",
    image: "/products/placeholder.jpg",
    description: "Temel klinik ihtiyaçlara uygun, hafif ve kullanışlı optik büyütme sistemi.",
  },
  {
    id: "looks3000",
    name: "Looks3000",
    image: "/products/placeholder.jpg",
    description: "Uzun süreli kullanımda konfor sağlayan pratik cerrahi teleskop modeli.",
  },
  {
    id: "looks2500",
    name: "Looks2500",
    image: "/products/placeholder.jpg",
    description: "Hassas çalışma alanları için geliştirilmiş giriş seviyesi optik çözüm.",
  },
  {
    id: "looks2000",
    name: "Looks2000",
    image: "/products/placeholder.jpg",
    description: "Temel büyütme ihtiyacını karşılayan sade ve işlevsel cerrahi model.",
  },
  {
    id: "looks1500",
    name: "Looks1500",
    image: "/products/placeholder.jpg",
    description: "Günlük operasyonel kullanım için hafif ve ekonomik teleskop alternatifi.",
  },
  {
    id: "looks1200",
    name: "Looks1200",
    image: "/products/placeholder.jpg",
    description: "Klinik başlangıç düzeyi ihtiyaçlar için tasarlanmış kompakt optik ürün.",
  },
  {
    id: "looks900",
    name: "Looks900",
    image: "/products/placeholder.jpg",
    description: "Temel kullanım senaryolarına uygun, sade ve erişilebilir optik sistem.",
  },
];

export default function ProductCategoryPage({
  params,
}: {
  params: { slug: string };
}) {

  const title = CATEGORY_TITLE[params.slug] ?? "Ürünler";
let products = PRODUCTS_10;

if (params.slug === "frames-loupes") {
  products = [
    { id: "frame1", name: "Frame 1", image: "/products/placeholder.jpg" },
    { id: "frame2", name: "Frame 2", image: "/products/placeholder.jpg" },
    { id: "frame3", name: "Frame 3", image: "/products/placeholder.jpg" },
    { id: "frame4", name: "Frame 4", image: "/products/placeholder.jpg" },
    { id: "frame5", name: "Frame 5", image: "/products/placeholder.jpg" },
    { id: "frame6", name: "Frame 6", image: "/products/placeholder.jpg" },
    { id: "frame7", name: "Frame 7", image: "/products/placeholder.jpg" },
    { id: "frame8", name: "Frame 8", image: "/products/placeholder.jpg" },
    { id: "frame9", name: "Frame 9", image: "/products/placeholder.jpg" },
    { id: "frame10", name: "Frame 10", image: "/products/placeholder.jpg" },
    { id: "frame11", name: "Frame 11", image: "/products/placeholder.jpg" },
    { id: "frame12", name: "Frame 12", image: "/products/placeholder.jpg" },
    { id: "frame13", name: "Frame 13", image: "/products/placeholder.jpg" },
  ];
}
  return (
    <main className="min-h-screen bg-[#cfe9ff] text-[#0f172a]">
      {/* 1) Navbar üstte kalsın */}
      <Navbar />

      {/* 2) Sayfa içerik alanı */}
      <section className="px-8 md:px-16 lg:px-24 py-24">
        {/* Üst başlık alanı */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-black/50">
              KUSYUVASİHELİN / GLOBAL SYSTEMS
            </p>

            <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-[#6b4f3a]">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-base md:text-lg text-black/70 leading-relaxed">
              Ürünlerimizi inceleyin. Her kart bir ürünü temsil eder; görselleri
              birazdan ekleyeceğiz.
            </p>
          </div>

          <Link
            href="/products"
            className="text-sm text-[#6b4f3a] hover:underline whitespace-nowrap"
          >
            ← Ürünlere Dön
          </Link>
        </div>

        {/* Xenosys tarzı: 3 sütun grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Link
  key={p.id}
  href={`/products/surgical-telescopes/${p.id}`}
  className="block rounded-2xl bg-white shadow-sm border border-black/10 overflow-hidden"
>
              {/* Görsel alanı */}
              <div className="aspect-[4/3] bg-black/5">
                {/* Şimdilik img kullandım; istersen next/image'a da geçiririz */}
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Ürün adı */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black">{p.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}