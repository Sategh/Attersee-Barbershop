import { motion } from "framer-motion";
import { Award, Scissors, Crown } from "lucide-react";

const features = [
  {
    icon: <Award size={42} />,
    title: "Erfahrung & Qualität",
    text: "Moderne Barber-Techniken, saubere Übergänge und höchste Präzision bei jedem Haarschnitt.",
  },
  {
    icon: <Scissors size={42} />,
    title: "Präzise Schnitte",
    text: "Von klassischen Barbercuts bis zu modernen Fades – perfekt auf deinen Stil abgestimmt.",
  },
  {
    icon: <Crown size={42} />,
    title: "Premium Service",
    text: "Entspannte Atmosphäre, hochwertige Produkte und persönliche Beratung für jeden Kunden.",
  },
];

const Features = () => {
  return (
    <section
      id="leistungen"
      className="bg-[#0B0B0B] py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] lg:tracking-[0.45em] text-yellow-500 font-semibold text-xs sm:text-sm">
            Warum Attersee Barber Shop
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5">
            Mehr als nur ein Haarschnitt
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-8">
            Wir verbinden klassische Barberkunst mit modernen Techniken und
            schaffen ein Erlebnis, das weit über einen gewöhnlichen
            Friseurbesuch hinausgeht.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-16 lg:mt-20">
                  {features.map((feature, index) => (

          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            className="
            group
            bg-[#151515]
            border
            border-white/10
            rounded-3xl
            p-8
            lg:p-10
            shadow-xl
            transition-all
            duration-500
            lg:hover:-translate-y-3
            lg:hover:border-yellow-500
            lg:hover:shadow-[0_20px_60px_rgba(234,179,8,0.15)]
            "
          >

            <div
              className="
              text-yellow-500
              transition-transform
              duration-500
              lg:group-hover:scale-110
              "
            >
              {feature.icon}
            </div>

            <h3 className="text-white text-2xl font-bold mt-8">
              {feature.title}
            </h3>

            <p className="text-gray-400 mt-5 leading-8">
              {feature.text}
            </p>

          </motion.div>

        ))}

        </div>

      </div>

    </section>
  );
};

export default Features;
        