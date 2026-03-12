import Navbar from "../../navbar";
import Link from "next/link";

const PRODUCTS = [
  {
    title: "Surgical Telescopes",
    desc: "Professional optical systems developed for high-precision medical use.",
    tag: "Optics",
    slug: "surgical-telescopes",
  },
  {
    title: "Frames & Loupe Systems",
    desc: "Ergonomic and durable frame and loupe solutions for daily clinical comfort.",
    tag: "Ergonomics",
    slug: "frames-loupes",
  },
  {
    title: "Accessories",
    desc: "Essential accessories and complementary components for your clinical setup.",
    tag: "Components",
    slug: "accessories",
  },
];

export default function EnglishProductsPage() {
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
              Products
            </h1>

            <p className="mt-4 max-w-2xl text-base md:text-lg text-black/70 leading-relaxed">
              Explore our products. Each card represents a product category.
            </p>
          </div>

          <Link
            href="/en"
            className="text-sm text-[#6b4f3a] hover:underline whitespace-nowrap"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((p) => (
            <Link
              key={p.title}
              href={`/en/products/${p.slug}`}
              className="group block rounded-2xl border border-black/10 bg-white p-8 hover:border-black/20 transition"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-[#0f172a]/45">
                {p.tag}
              </p>

              <h3 className="mt-3 text-lg font-semibold text-[#0f172a]">
                {p.title}
              </h3>

              <p className="mt-4 text-sm text-[#0f172a]/70 leading-relaxed">
                {p.desc}
              </p>

              <div className="mt-6 h-[1px] w-0 bg-[#6b4f3a]/40 transition-all duration-300 group-hover:w-16" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}