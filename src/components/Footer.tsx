import logo from "../assets/logo1.png";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Camera,
  ArrowUp,
} from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 relative">

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="
        fixed
        bottom-6
        right-6
        z-40
        w-12
        h-12
        rounded-full
        bg-yellow-600
        hover:bg-yellow-500
        hover:shadow-[0_0_30px_rgba(234,179,8,.45)]
        transition-all
        duration-300
        flex
        items-center
        justify-center
        text-white
        "
      >
        <ArrowUp size={22} />
      </button>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14"
        >          {/* Logo */}

          <div>

            <img
              src={logo}
              alt="Attersee Barber Shop"
              className="w-32 sm:w-36 object-contain"
            />

            <p className="text-gray-400 leading-8 mt-6">
              Klassische Barberkunst trifft auf moderne Styles.
              Präzision, Qualität und persönlicher Service
              stehen bei uns an erster Stelle.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Navigation
            </h3>

            <div className="space-y-4">

              {[
                ["Home", "#"],
                ["Leistungen", "#leistungen"],
                ["Galerie", "#galerie"],
                ["Preise", "#preise"],
                ["Kontakt", "#kontakt"],
              ].map(([name, href]) => (

                <a
                  key={name}
                  href={href}
                  className="block text-gray-400 hover:text-yellow-500 transition"
                >
                  {name}
                </a>

              ))}

            </div>

          </div>

          {/* Kontakt */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Kontakt
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">

                <MapPin className="text-yellow-500 mt-1" size={20} />

                <p className="text-gray-400 leading-7">
                  Attergaustraße 43
                  <br />
                  4880 St. Georgen im Attergau
                </p>

              </div>

              <div className="flex gap-4">

                <Phone className="text-yellow-500" size={20} />

                <a
                  href="tel:+436766401039"
                  className="text-gray-400 hover:text-yellow-500 transition"
                >
                  +43 676 640 1039
                </a>

              </div>

              <div className="flex gap-4">

                <Mail className="text-yellow-500" size={20} />

                <a
                  href="mailto:info@atterseebarber.at"
                  className="text-gray-400 hover:text-yellow-500 transition break-all"
                >
                  info@atterseebarber.at
                </a>

              </div>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Social Media
            </h3>

            <p className="text-gray-400 mb-8 leading-7">
              Folge uns auf Instagram und Facebook
              für aktuelle Styles und Neuigkeiten.
            </p>

            <div className="flex gap-4">

              <a
                href="#"
                className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                transition-all
                duration-300
                hover:bg-yellow-500
                hover:text-black
                hover:shadow-[0_0_25px_rgba(234,179,8,.35)]
                "
              >
                <Globe size={22} />
              </a>

              <a
                href="#"
                className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                transition-all
                duration-300
                hover:bg-yellow-500
                hover:text-black
                hover:shadow-[0_0_25px_rgba(234,179,8,.35)]
                "
              >
                <Camera size={22} />
              </a>

            </div>

          </div>

        </motion.div>

      </div>

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Attersee Barber Shop.
            Alle Rechte vorbehalten.
          </p>

          <p className="text-gray-500 text-sm text-center md:text-right">
            Entwickelt von{" "}
            <span className="text-yellow-500 font-semibold">
              M&K
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;