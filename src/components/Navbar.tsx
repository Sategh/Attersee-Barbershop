import { useEffect, useState } from "react";
import logo from "../assets/logo1.png";

const links = [
  { name: "Home", href: "#" },
  { name: "Leistungen", href: "#leistungen" },
  { name: "Preise", href: "#preise" },
  { name: "Galerie", href: "#galerie" },
  { name: "Kontakt", href: "#kontakt" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
  ? "bg-white/10 backdrop-blur-2xl border-b border-white/15 shadow-xl"
  : "bg-transparent border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto h-24 px-8 flex items-center justify-between">

        {/* Logo */}

        <a href="#" className="flex items-center gap-2">

         <img
  src={logo}
  alt="Attersee Barber Shop"
  className="object-contain w-[120px] h-[120px] transition-all duration-500"
/>

          <div>

            <h1 className="text-white font-bold tracking-[0.25em] text-xl">
              ATTERSEE
            </h1>

            <p className="uppercase text-yellow-500 text-xs tracking-[0.45em]">
              Barber Shop
            </p>

          </div>

        </a>

        {/* Menü */}

        <nav className="hidden lg:flex items-center gap-10">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                relative
                text-white
                font-medium
                hover:text-yellow-500
                transition
                duration-300
                after:absolute
                after:left-0
                after:-bottom-2
                after:h-[2px]
                after:w-0
                after:bg-yellow-500
                after:transition-all
                hover:after:w-full
              "
            >
              {link.name}
            </a>
          ))}

        </nav>

        {/* Button */}

        <button
          className="
          hidden lg:block
          px-7
          py-3
          rounded-full
          bg-yellow-600
          hover:bg-yellow-500
          text-white
          font-semibold
          transition-all
          duration-300
          hover:shadow-[0_0_25px_rgba(234,179,8,0.5)]
          "
        >
          Termin buchen
        </button>

      </div>
    </header>
  );
};

export default Navbar;