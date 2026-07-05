import { motion } from "framer-motion";

import gallery1 from "../assets/gallery/gallery4.png";
import gallery2 from "../assets/gallery/gallery2.png";
import gallery3 from "../assets/gallery/gallery5.png";
import gallery4 from "../assets/gallery/gallery6.png";
import gallery5 from "../assets/gallery/gallery3.png";
import gallery6 from "../assets/gallery/gallery1.jpg";

const Gallery = () => {
  return (
    <section
      id="galerie"
      className="bg-[#080808] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Überschrift */}

        <div className="text-center mb-16 lg:mb-20">

          <p className="uppercase tracking-[0.35em] lg:tracking-[0.45em] text-yellow-500 font-semibold text-xs sm:text-sm">
            Galerie
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5">
            Unsere Arbeiten
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-8">
            Qualität erkennt man nicht nur am Ergebnis,
            sondern an jedem einzelnen Detail.
            Hier bekommst du einen Einblick in unsere Arbeit.
          </p>

        </div>

        {/* Mobile */}

        <div className="flex flex-col gap-6 lg:hidden">

          {[
            {
              image: gallery6,
              title: "Premium Atmosphäre",
            },
            {
              image: gallery2,
              title: "Kinderhaarschnitt",
            },
            {
              image: gallery5,
              title: "Bartpflege",
            },
            {
              image: gallery1,
              title: "Skin Fade",
            },
            {
              image: gallery3,
              title: "Barber bei der Arbeit",
            },
            {
              image: gallery4,
              title: "Low Fade",
            },
          ].map((item, index) => (<motion.div
  key={item.title}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    delay: index * 0.12,
  }}
  viewport={{ once: true }}
  className="relative overflow-hidden rounded-3xl h-[260px]"
>

  <img
    src={item.image}
    alt={item.title}
    className="w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

  <div className="absolute bottom-6 left-6">

    <h3 className="text-white text-2xl font-bold">
      {item.title}
    </h3>

    <div className="w-14 h-[3px] bg-yellow-500 mt-3"></div>

  </div>

</motion.div>

))}

</div>

{/* Desktop */}

<div className="hidden lg:grid grid-cols-12 gap-6">

  {/* Großes Bild */}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="col-span-7 group relative overflow-hidden rounded-3xl h-[620px]"
  >

    <img
      src={gallery6}
      alt="Premium Atmosphäre"
      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

    <div className="absolute bottom-8 left-8">

      <p className="text-yellow-500 uppercase tracking-[0.35em] text-sm">
        Salon
      </p>

      <h3 className="text-white text-4xl font-bold mt-2">
        Premium Atmosphäre
      </h3>

    </div>

  </motion.div>

  {/* Rechte Bilder */}

  <div className="col-span-5 flex flex-col gap-6">

    {[
      {
        image: gallery2,
        title: "Kinderhaarschnitt",
      },
      {
        image: gallery5,
        title: "Bartpflege",
      },
    ].map((item) => (

      <div
        key={item.title}
        className="group relative overflow-hidden rounded-3xl h-[297px]"
      >

        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">
          {item.title}
        </h3>

      </div>

    ))}

  </div>

  {/* Untere Reihe */}

  {[
    {
      image: gallery1,
      title: "Skin Fade",
    },
    {
      image: gallery3,
      title: "Barber bei der Arbeit",
    },
    {
      image: gallery4,
      title: "Low Fade",
    },
  ].map((item) => (

    <div
      key={item.title}
      className="col-span-4 group relative overflow-hidden rounded-3xl h-[360px]"
    >

      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/55 transition duration-500"></div>

      <div className="absolute bottom-6 left-6">

        <h3 className="text-white text-2xl font-bold">
          {item.title}
        </h3>

        <div className="w-14 h-[3px] bg-yellow-500 mt-3"></div>

      </div>

    </div>

  ))}

</div>

</div>

</section>
);
};

export default Gallery;