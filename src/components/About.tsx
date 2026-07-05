import about from "../assets/logo1.png";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const points = [
  "Moderne Haarschnitte",
  "Präzise Bartpflege",
  "Persönlicher Service",
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#080808] py-24 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Text */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >

            <p className="uppercase tracking-[0.35em] lg:tracking-[0.45em] text-yellow-500 font-semibold text-xs sm:text-sm">
              Über Uns
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5 leading-tight">
              Tradition trifft
              <br />
              moderne Barberkunst.
            </h2>

            <div className="w-20 lg:w-24 h-1 bg-yellow-500 rounded-full mt-7"></div>

            <p className="text-gray-400 text-base sm:text-lg leading-8 lg:leading-9 mt-8">
              Bei <span className="text-white font-semibold">Attersee Barber Shop</span>
              verbinden wir klassische Barberkunst mit modernen Trends.
              Unser Ziel ist es, jedem Kunden einen präzisen Haarschnitt,
              professionelle Bartpflege und eine entspannte Atmosphäre zu bieten.
            </p>

            <p className="text-gray-400 text-base sm:text-lg leading-8 lg:leading-9 mt-6">
              Qualität, Sauberkeit und persönlicher Service stehen bei uns
              an erster Stelle – damit jeder Kunde den Salon mit einem
              perfekten Gefühl verlässt.
            </p>

            <div className="mt-10 space-y-5">
                            {points.map((point) => (

                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >

                  <div
                    className="
                    w-10
                    h-10
                    rounded-full
                    bg-yellow-500
                    flex
                    items-center
                    justify-center
                    shadow-[0_0_20px_rgba(234,179,8,.35)]
                    "
                  >

                    <Check
                      size={20}
                      className="text-black"
                    />

                  </div>

                  <span className="text-white text-base sm:text-lg">
                    {point}
                  </span>

                </motion.div>

              ))}

            </div>

            <button
              className="
              mt-12
              w-full
              sm:w-auto
              sm:px-10
              px-8
              py-4
              rounded-full
              bg-yellow-600
              hover:bg-yellow-500
              hover:shadow-[0_0_30px_rgba(234,179,8,.4)]
              transition-all
              duration-300
              text-white
              font-semibold
              "
            >
              Termin buchen
            </button>

          </motion.div>

          {/* Bild */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2"
          >

            <div className="absolute -inset-3 lg:-inset-4 rounded-3xl border border-yellow-500/20"></div>

            <img
              src={about}
              alt="Attersee Barber Shop"
              className="
              relative
              w-full
              h-[340px]
              sm:h-[450px]
              lg:h-[650px]
              rounded-3xl
              object-contain
              lg:object-cover
              bg-[#111111]
              transition
              duration-700
              lg:hover:scale-[1.02]
              shadow-2xl
              "
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default About;