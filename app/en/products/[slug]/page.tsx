import Navbar from "../../../navbar";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  image: string;
  description?: string;
};

const CATEGORY_TITLE: Record<string, string> = {
  "surgical-telescopes": "Surgical Telescopes",
  "frames-loupes": "Frames & Loupe Systems",
  accessories: "Accessories",
};

const PRODUCTS_10: Product[] = [
  {
    id: "looks7500",
    name: "Looks7500",
    image: "/products/looks7500.jpg",
    description: "High-precision optical system for professional surgical use.",
  },
  {
    id: "looks5000",
    name: "Looks5000",
    image: "/products/placeholder.jpg",
    description: "Balanced optical performance for daily clinical workflows.",
  },
  {
    id: "looks3700",
    name: "Looks3700",
    image: "/products/placeholder.jpg",
    description: "Compact magnification solution with clear imaging.",
  },
  {
    id: "looks3500",
    name: "Looks3500",
    image: "/products/placeholder.jpg",
    description: "Reliable optical support for routine procedures.",
  },
  {
    id: "looks3000",
    name: "Looks3000",
    image: "/products/placeholder.jpg",
    description: "Comfort-oriented surgical telescope for prolonged use.",
  },
  {
    id: "looks2500",
    name: "Looks2500",
    image: "/products/placeholder.jpg",
    description: "Entry-level precision optics for focused clinical tasks.",
  },
  {
    id: "looks2000",
    name: "Looks2000",
    image: "/products/placeholder.jpg",
    description: "Functional and practical magnification system.",
  },
  {
    id: "looks1500",
    name: "Looks1500",
    image: "/products/placeholder.jpg",
    description: "Lightweight and efficient solution for daily use.",
  },
  {
    id: "looks1200",
    name: "Looks1200",
    image: "/products/placeholder.jpg",
    description: "Compact optical product for core clinical needs.",
  },
  {
    id: "looks900",
    name: "Looks900",
    image: "/products/placeholder.jpg",
    description: "Accessible optical system for essential applications.",
  },
];

export default async function EnglishProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = CATEGORY_TITLE[slug] ?? "Products";
  let products = PRODUCTS_10;

  if (slug === "frames-loupes") {
    products = Array.from({ length: 13 }).map((_, i) => ({
      id: `frame${i + 1}`,
      name: `Frame ${i + 1}`,
      image: "/products/placeholder.jpg",
      description: `Frame and loupe system ${i + 1}.`,
    }));
  }

  if (slug === "accessories") {
    products = Array.from({ length: 13 }).map((_, i) => ({
      id: `accessory${i + 1}`,
      name: `Accessory ${i + 1}`,
      image: "/products/placeholder.jpg",
      description: `Accessory product ${i + 1}.`,
    }));
  }

  return (
    <main className="min-h-screen bg-[#cfe9ff] text-[#0f172a]">
      <Navbar lang="en" />

      <section className="px-8 md:px-16 lg:px-24 py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-black/50">
              KUSYUVASİHELİN / GLOBAL SYSTEMS
            </p>

            <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-[#6b4f3a]">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-base md:text-lg text-black/70 leading-relaxed">
              Review our products. Each card represents a specific model.
            </p>
          </div>

          <Link
            href="/en/products"
            className="text-sm text-[#6b4f3a] hover:underline whitespace-nowrap"
          >
            ← Back to Products
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/en/products/${slug}/${p.id}`}
              className="block rounded-2xl bg-white shadow-sm border border-black/10 overflow-hidden"
            >
              <div className="aspect-[4/3] bg-black/5">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>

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