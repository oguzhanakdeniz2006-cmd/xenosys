import Showcase from "../components/Showcase";
import Hero from "../components/Hero";
import Navbar from "../navbar";
import ProductImageCarouselEn from "../components/ProductImageCarouselEn";

export default function EnglishPage() {
  return (
    <main className="min-h-screen text-[#6b4f3a]">
      <Navbar lang="en" />
      <Hero lang="en" />
      <Showcase lang="en" />

      <section
        id="products"
        className="px-8 md:px-16 lg:px-24 py-28 border-t border-black/10"
      >
        <div className="w-full">
          <p className="text-xs tracking-[0.3em] uppercase text-black/50">
            PRODUCTS
          </p>

          <h2 className="mt-6 text-3xl md:text-4xl font-semibold text-black">
            Professional Optical Systems
          </h2>

          <div className="mt-12">
            <ProductImageCarouselEn />
          </div>
        </div>
      </section>

      <section
        id="solutions"
        className="px-8 md:px-16 lg:px-24 py-20 border-t border-black/10"
      >
        <div className="max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
            Solutions
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">
                System Integration
              </h3>
              <p className="mt-3 text-sm text-[#444444]">
                We unify platforms, hardware, and workflows into one reliable
                system.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">
                Infrastructure Engineering
              </h3>
              <p className="mt-3 text-sm text-[#444444]">
                Scalable and secure network infrastructure and system foundations
                built for growth.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">
                Smart Technology
              </h3>
              <p className="mt-3 text-sm text-[#444444]">
                Automation and intelligent control systems for modern facilities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/10 hover:border-black/20 transition">
              <h3 className="font-semibold text-base text-black">
                IT Consulting
              </h3>
              <p className="mt-3 text-sm text-[#444444]">
                System architecture consulting, audits, and long-term operational
                support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="px-8 md:px-16 lg:px-24 py-20 border-t border-black/10"
      >
        <div className="max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
            Contact
          </h2>

          <p className="mt-6 text-black/70">kasimart@gmail.com</p>
        </div>
      </section>
    </main>
  );
}