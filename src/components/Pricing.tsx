import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import gallery1 from "../assets/gallery/gallery1.jpg";
import gallery2 from "../assets/gallery/gallery2.png";
import gallery3 from "../assets/gallery/gallery3.png";
import gallery4 from "../assets/gallery/gallery4.png";
import gallery5 from "../assets/gallery/gallery5.png";
import gallery6 from "../assets/gallery/gallery6.png";

type Service = {
  title: string;
  price: string;
  image: string;
  description: string;
};

const services: Service[] = [
  {
    title: "Herrenhaarschnitt",
    price: "18 €",
    image: gallery1,
    description:
      "Moderner oder klassischer Herrenhaarschnitt mit höchster Präzision.",
  },
  {
    title: "Kinderschnitt",
    price: "13 €",
    image: gallery2,
    description:
      "Professionelle Haarschnitte für Kinder in entspannter Atmosphäre.",
  },
  {
    title: "Mode-Bartschnitt",
    price: "13 €",
    image: gallery3,
    description:
      "Perfekt geformte Bartkonturen passend zu deinem Stil.",
  },
  {
    title: "Bart Rasur",
    price: "10 €",
    image: gallery5,
    description:
      "Traditionelle Rasur mit sauberen Konturen.",
  },
  {
    title: "Augenbrauen zupfen",
    price: "5 €",
    image: gallery5,
    description:
      "Für einen gepflegten und sauberen Look.",
  },
  {
    title: "Gesichtshaare zupfen",
    price: "5 €",
    image: gallery5,
    description:
      "Schonende Entfernung störender Gesichtshaare.",
  },
  {
    title: "Gesichtssauna",
    price: "15 €",
    image: gallery6,
    description:
      "Entspannende Pflege für Gesicht und Haut.",
  },
  {
    title: "Haare waschen",
    price: "5 €",
    image: gallery6,
    description:
      "Hochwertige Pflegeprodukte für frisches Haar.",
  },
  {
    title: "Maschinenschnitt",
    price: "14 €",
    image: gallery4,
    description:
      "Präziser Maschinenschnitt mit sauberem Übergang.",
  },
  {
    title: "Kopfrasur",
    price: "16 €",
    image: gallery4,
    description:
      "Professionelle Kopfrasur mit perfektem Finish.",
  },
  {
    title: "Waxing",
    price: "8 €",
    image: gallery6,
    description:
      "Schnelle und gründliche Haarentfernung.",
  },
];

export default function Pricing() {
  const [active, setActive] = useState<Service>(services[0]);

  return (
    <section
      id="preise"
      className="bg-[#080808] py-24 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] lg:tracking-[0.45em] text-yellow-500 font-semibold text-xs sm:text-sm">
            Unsere Preise
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5">
            Transparente Preise
          </h2>

          <p className="text-gray-400 text-base sm:text-lg mt-6 max-w-3xl mx-auto leading-8">
            Faire Preise, hochwertige Arbeit und keine versteckten Kosten.
          </p>

        </div>

        {/* Mobile */}

        <div className="lg:hidden mt-16 space-y-6">

          {services.map((service, index) => (          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#141414] shadow-xl"
          >

            <img
              src={service.image}
              alt={service.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <div className="flex items-center justify-between">

                <h3 className="text-white text-2xl font-bold">
                  {service.title}
                </h3>

                <span className="text-yellow-500 text-2xl font-bold">
                  {service.price}
                </span>

              </div>

              <p className="text-gray-400 leading-8 mt-5">
                {service.description}
              </p>

              <button
                className="
                mt-8
                w-full
                bg-yellow-600
                hover:bg-yellow-500
                transition-all
                duration-300
                py-4
                rounded-full
                text-white
                font-semibold
                "
              >
                Termin buchen
              </button>

            </div>

          </motion.div>

          ))}

        </div>

        {/* Desktop */}

        <div className="hidden lg:grid lg:grid-cols-2 gap-16 mt-20">

          {/* Linke Seite */}

          <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#111111]">

            {services.map((service, index) => (

              <button
                key={service.title}
                onMouseEnter={() => setActive(service)}
                onClick={() => setActive(service)}
                className={`group relative w-full flex items-center justify-between px-8 py-6 transition-all duration-300 text-left

                ${
                  index !== services.length - 1
                    ? "border-b border-white/10"
                    : ""
                }

                ${
                  active.title === service.title
                    ? "bg-white/5"
                    : "hover:bg-white/5"
                }`}
              >

                <span
                  className={`absolute left-0 top-0 h-full w-[4px] transition-all duration-300

                  ${
                    active.title === service.title
                      ? "bg-yellow-500"
                      : "bg-transparent group-hover:bg-yellow-500"
                  }`}
                />

                <h3
                  className={`font-semibold text-lg transition-all duration-300

                  ${
                    active.title === service.title
                      ? "text-yellow-500"
                      : "text-white"
                  }`}
                >
                  {service.title}
                </h3>

                <span
                  className={`font-bold text-xl transition-all duration-300

                  ${
                    active.title === service.title
                      ? "text-yellow-500"
                      : "text-white"
                  }`}
                >
                  {service.price}
                </span>

              </button>

            ))}

          </div>

          {/* Rechte Seite */}

          <div className="sticky top-32">

            <div className="rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,.35)]">

              <AnimatePresence mode="wait">

                <motion.img
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-[540px] object-cover"
                />

              </AnimatePresence>

              <div className="p-8">

                <p className="uppercase tracking-[0.35em] text-yellow-500 text-sm">
                  Leistung
                </p>

                <h3 className="text-white text-4xl font-bold mt-3">
                  {active.title}
                </h3>

                <p className="text-gray-400 mt-6 leading-8">
                  {active.description}
                </p>

                <div className="mt-10 flex items-center justify-between">

                  <div>

                    <p className="text-gray-500 text-sm">
                      Preis
                    </p>

                    <h4 className="text-yellow-500 text-4xl font-bold mt-2">
                      {active.price}
                    </h4>

                  </div>

                  <button
                    className="
                    bg-yellow-600
                    hover:bg-yellow-500
                    hover:shadow-[0_0_35px_rgba(234,179,8,.45)]
                    transition-all
                    duration-300
                    rounded-full
                    px-9
                    py-4
                    text-white
                    font-semibold
                    "
                  >
                    Termin buchen
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}