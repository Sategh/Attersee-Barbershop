import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo1.png";

const links = [
  { name: "Home", href: "#" },
  { name: "Leistungen", href: "#leistungen" },
  { name: "Galerie", href: "#galerie" },
  { name: "Preise", href: "#preise" },
  { name: "Kontakt", href: "#kontakt" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[9999] transition-all duration-300 ${
          scrolled
            ? "bg-white/10 backdrop-blur-2xl border-b border-white/10"
            : "bg-transparent border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto h-24 px-5 lg:px-8 flex items-center justify-between">

          {/* Logo */}

          <a
            href="#"
            className="flex items-center gap-2 lg:gap-3"
          >
            <img
              src={logo}
              alt="Attersee Barber Shop"
              className="w-[90px] h-[90px] lg:w-[120px] lg:h-[120px] object-contain"
            />

            <div>

              <h1 className="text-white text-lg lg:text-xl font-bold tracking-[0.2em]">
                ATTERSEE
              </h1>

              <p className="uppercase text-yellow-500 tracking-[0.35em] text-[10px] lg:text-xs">
                Barber Shop
              </p>

            </div>

          </a>

          {/* Desktop */}

          <nav className="hidden lg:flex items-center gap-10">

            {links.map((link) => (

              <a
                key={link.name}
                href={link.href}
                className="
                relative
                text-white
                hover:text-yellow-500
                transition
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

          <button
            className="
            hidden
            lg:block
            bg-yellow-600
            hover:bg-yellow-500
            px-7
            py-3
            rounded-full
            text-white
            font-semibold
            transition
            "
          >
            Termin buchen
          </button>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(true)}
            className="
            lg:hidden
            flex
            items-center
            justify-center
            w-12
            h-12
            rounded-full
            bg-black/40
            backdrop-blur-xl
            border
            border-white/20
            text-white
            "
          >
            <Menu
              size={30}
              strokeWidth={2.2}
              className="text-white"
            />
          </button>

        </div>

      </header>
            {/* Mobile Fullscreen Menu */}

      <div
        className={`
          fixed
          inset-0
          z-[10000]
          lg:hidden
          bg-[#0B0B0B]
          transition-all
          duration-300
          ${
            menuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
      >

        {/* Top Bar */}

        <div className="h-24 px-5 flex items-center justify-between border-b border-white/10">

          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2"
          >

            <img
              src={logo}
              alt="Attersee Barber Shop"
              className="w-20 h-20 object-contain"
            />

            <div>

              <h1 className="text-white font-bold tracking-[0.2em] text-lg">
                ATTERSEE
              </h1>

              <p className="uppercase text-yellow-500 tracking-[0.35em] text-[10px]">
                Barber Shop
              </p>

            </div>

          </a>

          <button
            onClick={() => setMenuOpen(false)}
            className="
              w-12
              h-12
              rounded-full
              border
              border-white/20
              bg-white/5
              flex
              items-center
              justify-center
              text-white
            "
          >
            <X
              size={30}
              strokeWidth={2.2}
            />
          </button>

        </div>

        {/* Navigation */}

        <div className="h-[calc(100vh-96px)] flex flex-col justify-center items-center px-8">

          <nav className="flex flex-col items-center gap-8">

            {links.map((link) => (

              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  text-white
                  text-3xl
                  font-semibold
                  hover:text-yellow-500
                  transition
                "
              >
                {link.name}
              </a>

            ))}

          </nav>

          <button
            onClick={() => setMenuOpen(false)}
            className="
              mt-14
              w-full
              max-w-[280px]
              bg-yellow-600
              hover:bg-yellow-500
              py-4
              rounded-full
              text-white
              font-semibold
              transition
            "
          >
            Termin buchen
          </button>

        </div>

      </div>

    </>
  );
};

export default Navbar;