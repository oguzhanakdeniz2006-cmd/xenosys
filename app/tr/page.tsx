import Hero from "../components/Hero";
import Navbar from "../navbar";
import ProductImageCarousel from "../components/ProductImageCarousel";

export default function TurkishPage() {
  return (
    <main className="min-h-screen text-[#6b4f3a]">
      <Navbar lang="tr" />
      <Hero lang="tr" />

      <section
        id="urunler"
        className="px-8 md:px-16 lg:px-24 py-28 border-t border-black/10"
      >
        <div className="w-full">
          <p className="text-xs tracking-[0.3em] uppercase text-black/50">
            ÜRÜNLER
          </p>

          <h2 className="mt-6 text-3xl md:text-4xl font-semibold text-black">
            Profesyonel Optik Sistemler
          </h2>

          <p className="mt-6 max-w-2xl text-black/70">
            Klinik mükemmeliyet ve ergonomik performans için tasarlanmış cerrahi
            teleskoplarımızı ve hassas optik çözümlerimizi keşfedin.
          </p>

          <ProductImageCarousel />
        </div>
      </section>
    </main>
  );
}