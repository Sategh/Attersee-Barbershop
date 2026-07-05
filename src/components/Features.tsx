import { Star, Scissors, Crown } from "lucide-react";

const features = [
  {
    icon: <Star size={40} />,
    title: "4.9 Google Bewertung",
    text: "Über 500 zufriedene Kunden vertrauen auf unsere Qualität und unseren Service.",
  },
  {
    icon: <Scissors size={40} />,
    title: "Präzise Schnitte",
    text: "Moderne Styles und klassische Barbercuts mit höchster Präzision.",
  },
  {
    icon: <Crown size={40} />,
    title: "Premium Service",
    text: "Entspannte Atmosphäre, hochwertige Produkte und persönliche Beratung.",
  },
];

const Features = () => {
  return (
    <section className="bg-[#0B0B0B] py-28" id="leistungen">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <p className="uppercase tracking-[0.4em] text-yellow-500 font-semibold">
            Warum Attersee Barber Shop
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Mehr als nur ein Haarschnitt
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            Wir verbinden klassische Barberkunst mit modernen Techniken und
            schaffen ein Erlebnis, das weit über einen gewöhnlichen Friseurbesuch
            hinausgeht.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="
              group
              bg-[#151515]
              border
              border-white/10
              rounded-3xl
              p-10
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-yellow-500
              hover:shadow-[0_20px_60px_rgba(234,179,8,0.15)]
              "
            >

              <div
                className="
                text-yellow-500
                transition-all
                duration-500
                group-hover:scale-110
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

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;