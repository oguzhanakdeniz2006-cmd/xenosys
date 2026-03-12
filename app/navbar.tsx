"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";

type MenuKey = "company" | "products" | "distributor" | "contact" | "troubleshooting" | null;

export default function Navbar({ lang = "tr" }: { lang?: "tr" | "en" }) {

  const pathname = usePathname();
const basePath = pathname.replace(/^\/(en|tr)/, "") || "/";
const trHref = basePath;
const enHref = basePath === "/" ? "/en" : `/en${basePath}`;

  const labels = {
  tr: {
    about: "HAKKIMIZDA",
    products: "ÜRÜNLER",
    distributor: "DİSTRİBÜTÖR",
    contact: "İLETİŞİM",
    troubleshooting: "SORUN GİDERME",
  },
  en: {
    about: "ABOUT",
    products: "PRODUCTS",
    distributor: "DISTRIBUTOR",
    contact: "CONTACT",
    troubleshooting: "TROUBLESHOOTING",
  },
};
  const [open, setOpen] = useState<MenuKey>(null);

  const items = useMemo(() => {
  return lang === "en"
    ? {
        company: ["Company History", "Introduction", "Our Philosophy"],
        products: ["Surgical Telescopes", "Frames & Loupe Systems", "Accessories"],
        distributor: ["Find a Distributor", "Apply", "Regions"],
        contact: ["Contact Form", "Location", "Support Email"],
        troubleshooting: ["User Manual", "FAQ", "Service Request"],
      }
    : {
        company: ["Şirket Tarihi", "Tanıtım", "Felsefemiz"],
        products: ["Cerrahi Teleskoplar", "Çerçeve & Loop Sistemleri", "Aksesuarlar"],
        distributor: ["Distribütör Bul", "Başvuru Yap", "Bölgeler"],
        contact: ["İletişim Formu", "Konum", "Destek E-Postası"],
        troubleshooting: ["Kullanım Kılavuzu", "Sık Sorulan Sorular", "Servis Talebi"],
      };
}, [lang]);

  const panelLinks = open ? items[open] : [];

  return (
    <header
      className="fixed top-0 left-0 w-full z-50"
      onMouseLeave={() => setOpen(null)}
    >
      {/* TOP BAR */}
      <div
  className={[
    "transition-colors duration-200",
    open
  ? "bg-gradient-to-br from-[#cfe9ff] via-[#b6dbff] to-[#a9d8ff]"
: "bg-gradient-to-br from-[#cfe9ff] via-[#b6dbff] to-[#a9d8ff]",
  ].join(" ")}
>
        <div className="px-8 md:px-16 lg:px-24 h-20 flex items-center justify-between">
          {/* Logo / Site Name */}
          <Link href={lang === "en" ? "/en" : "/"} className="text-2xl text-[#6b4f3a] font-extrabold italic tracking-wide">
  XENOSYS TR
</Link>

          {/* Menu */}
          <nav className="hidden lg:flex items-center gap-10 text-[#6b4f3a] text-sm font-semibold">
            <button
              type="button"
              onMouseEnter={() => setOpen("company")}
              className="hover:text-[#9a7a5a] transition"
            >
              {labels[lang].about}
            </button>

            <Link
  href={lang === "en" ? "/en/products" : "/products"}
  onMouseEnter={() => setOpen("products")}
  className="hover:text-[#9a7a5a] transition"
>
  {labels[lang].products}
</Link>

            <button
              type="button"
              onMouseEnter={() => setOpen("distributor")}
              className="hover:text-[#9a7a5a] transition"
            >
              {labels[lang].distributor}
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpen("contact")}
              className="hover:text-[#9a7a5a] transition"
            >
              {labels[lang].contact}
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpen("troubleshooting")}
              className="hover:text-[#9a7a5a] transition"
            >
              {labels[lang].troubleshooting}
            </button>
          </nav>

          <div className="flex items-center gap-4 text-base font-semibold text-[#6b4f3a]">

  <a href={enHref} className="flex items-center gap-2 hover:text-[#9a7a5a] transition">
  EN
  <img src="/flags/en.png" className="h-3 w-auto" />
</a>

<span className="opacity-40">|</span>

<a href={trHref} className="flex items-center gap-2 hover:text-[#9a7a5a] transition">
  TR
  <img src="/flags/tr.png" className="h-3 w-auto" />
</a>

</div>
        </div>
      </div>

      {/* DROPDOWN PANEL (BLUE) */}
      <div
        className={[
          "bg-gradient-to-br from-[#cfe9ff] via-[#b6dbff] to-[#a9d8ff] overflow-hidden transition-all duration-200",
          open ? "max-h-40" : "max-h-0",
        ].join(" ")}
      >
        <div className="px-8 md:px-16 lg:px-24">
          <div className="h-20 flex items-center justify-center gap-10 text-[#6b4f3a] font-medium">
            {panelLinks.map((label) => (
              <a
                key={label}
                href={
  label === "Cerrahi Teleskoplar" || label === "Surgical Telescopes"
    ? `${lang === "en" ? "/en" : ""}/products/surgical-telescopes`
    : label === "Çerçeve & Loop Sistemleri" || label === "Frames & Loupe Systems"
    ? `${lang === "en" ? "/en" : ""}/products/frames-loupes`
    : label === "Aksesuarlar" || label === "Accessories"
    ? `${lang === "en" ? "/en" : ""}/products/accessories`
    : "#"
}
                className="hover:text-[#9a7a5a] transition"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}