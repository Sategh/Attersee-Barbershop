import logo from "../assets/logo1.png";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Camera,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid lg:grid-cols-4 gap-14">

          {/* Logo */}

          <div>

            <img
              src={logo}
              alt="Attersee Barber Shop"
              className="w-36 object-contain"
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

              <a href="#" className="block text-gray-400 hover:text-yellow-500 transition">
                Home
              </a>

              <a href="#leistungen" className="block text-gray-400 hover:text-yellow-500 transition">
                Leistungen
              </a>

              <a href="#galerie" className="block text-gray-400 hover:text-yellow-500 transition">
                Galerie
              </a>

              <a href="#preise" className="block text-gray-400 hover:text-yellow-500 transition">
                Preise
              </a>

              <a href="#kontakt" className="block text-gray-400 hover:text-yellow-500 transition">
                Kontakt
              </a>

            </div>

          </div>

          {/* Kontakt */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Kontakt
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">

                <MapPin
                  className="text-yellow-500 mt-1"
                  size={20}
                />

                <p className="text-gray-400">
                  Attergaustraße 43
                  <br />
                  4880 St. Georgen im Attergau
                </p>

              </div>

              <div className="flex gap-4">

                <Phone
                  className="text-yellow-500"
                  size={20}
                />

                <p className="text-gray-400">
                  +43 676 640 1039
                </p>

              </div>

              <div className="flex gap-4">

                <Mail
                  className="text-yellow-500"
                  size={20}
                />

                <p className="text-gray-400">
                  info@atterseebarber.at
                </p>

              </div>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Social Media
            </h3>

            <p className="text-gray-400 mb-8">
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
                hover:bg-yellow-500
                hover:text-black
                transition-all
                duration-300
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
                hover:bg-yellow-500
                hover:text-black
                transition-all
                duration-300
                "
              >
                <Camera size={22} />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Attersee Barber Shop.
            Alle Rechte vorbehalten.
          </p>

          <p className="text-gray-500 text-sm">
            Entwickelt von{" "}
            <span className="text-yellow-500 font-medium">
              Websiten
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;