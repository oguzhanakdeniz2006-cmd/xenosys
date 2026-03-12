import Showcase from "./components/Showcase";
import Hero from "./components/Hero";
import Navbar from "./navbar";
import ProductImageCarousel from "./components/ProductImageCarousel";
export default function Home() {
  return (
    <main className="min-h-screen text-[#6b4f3a]">
      <Navbar />
      <Hero />
      <Showcase />
      <section
  id="solutions"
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
      Klinik mükemmeliyet ve ergonomik performans için tasarlanmış cerrahi teleskoplarımızı ve hassas optik çözümlerimizi keşfedin.
    </p>

    <div className="mt-12">
      <ProductImageCarousel />
    </div>
  </div>
</section>

      {/* SOLUTIONS SECTION */}
      <section id="solutions" className="px-8 md:px-16 lg:px-24 py-20 border-t border-black/10">
        <div className="max-w-6xl">

          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
            Çözümler
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">Sistem Entegrasyonu</h3>
              <p className="mt-3 text-sm text-[#444444]">
                Platformları, donanımları ve iş akışlarını tek bir güvenilir sistemde birleştiriyoruz.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">Altyapı Mühendisliği</h3>
              <p className="mt-3 text-sm text-[#444444]">
                Büyüme için ölçeklenebilir ve güvenli ağ altyapıları ve sistem temelleri.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">Akıllı Teknoloji</h3>
              <p className="mt-3 text-sm text-[#444444]">
                Modern tesisler için otomasyon ve akıllı kontrol sistemleri.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">BT Danışmanlığı</h3>
              <p className="mt-3 text-sm text-[#444444]">
                Sistem mimarisi danışmanlığı, denetimler ve uzun vadeli operasyonel destek.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="px-8 md:px-16 lg:px-24 py-20 border-t border-black/10">
        <div className="max-w-6xl">

          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
            İletişim
          </h2>

          <p className="mt-6 text-black/70">
            kasimart@gmail.com
          </p>

        </div>
      </section>

    </main>
  );
}