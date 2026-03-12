// app/products/page.tsx
import Navbar from "../navbar";
import Link from "next/link";

const PRODUCTS = [
  {
    title: "Cerrahi Teleskoplar",
    desc: "Profesyonel tıbbi kullanım için geliştirilmiş yüksek hassasiyetli optik sistemler.",
    tag: "Optik",
    slug: "surgical-telescopes",
  },
  {
    title: "Çerçeve & Loop Sistemleri",
    desc: "Günlük klinik konfor için ergonomik ve dayanıklı çerçeve ve loop çözümleri.",
    tag: "Ergonomi",
    slug: "frames-loupes",
  },
  {
    title: "Aksesuarlar",
    desc: "Klinik kurulumunuzu tamamlayan temel ek bileşenler ve aksesuarlar.",
    tag: "Bileşenler",
    slug: "accessories",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen text-[#0f172a] bg-[linear-gradient(180deg,#8ec5ff_0%,#dff1ff_60%,#ffffff_100%)]">
      <Navbar />

      <section className="relative px-8 md:px-16 lg:px-24 pt-32 pb-20">
        {/* soft glow like the rest of the site */}
        <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[820px] rounded-full opacity-25 blur-3xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9),transparent_60%)]" />
        <div className="pointer-events-none absolute -right-64 top-24 h-[520px] w-[820px] rounded-full opacity-20 blur-3xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.65),transparent_60%)]" />

        <div className="relative max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-[#6b4f3a]/70">
            KUSYUVASIHELIN / GLOBAL SYSTEMS
          </p>

          <div className="mt-6 flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h1 className="text-4xl md:text-6xl leading-[1.05] font-semibold tracking-tight text-[#6b4f3a]">
                Ürünlerimiz
              </h1>
              <p className="mt-4 max-w-2xl text-base md:text-lg text-[#0f172a]/70">
                Klinik mükemmeliyet ve ergonomik performans için tasarlanmış cerrahi teleskop ve hassas optik çözümlerimizi keşfedin.
              </p>
            </div>

            <Link
              href="/#top"
              className="text-sm font-medium text-[#6b4f3a] hover:text-[#5a3f2e] transition"
            >
              ← Ana Sayfaya Dön
            </Link>
          </div>

          {/* Cards (same grid language as the site) */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
  <Link
    key={p.title}
    href={`/products/${p.slug}`}
    className="group block rounded-2xl border border-black/10 bg-white p-8 shadow-sm hover:shadow-md transition"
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
        </div>
      </section>
    </main>
  );
}