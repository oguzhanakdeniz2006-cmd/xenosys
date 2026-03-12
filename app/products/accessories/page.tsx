import Navbar from "../../navbar";

export default function AccessoriesPage() {
  return (
    <main className="min-h-screen bg-[#cfe9ff]">
      <Navbar />

      <section className="px-8 md:px-16 lg:px-24 py-24">
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 13 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white shadow-sm border border-black/10 overflow-hidden"
            >
              <div className="aspect-[4/3] bg-black/5"></div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-black">
                  Accessory {i + 1}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}