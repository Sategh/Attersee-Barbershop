import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Hintergrund */}
      <img
        src={hero}
        alt="Attersee Barber Shop"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-between px-8">

        {/* Linke Seite */}
        <div className="max-w-xl">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-[2px] bg-yellow-500"></div>

            <span className="uppercase tracking-[0.4em] text-yellow-500 text-sm">
              Premium Barber Shop
            </span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black text-white leading-none">
            ATTERSEE
          </h1>

          <h2 className="mt-5 text-3xl lg:text-4xl font-light uppercase tracking-[0.35em] text-gray-200">
            Barber Shop
          </h2>

          <p className="mt-8 text-lg lg:text-xl leading-9 text-gray-300">
            Klassische Barberkunst trifft auf moderne Styles.
            Perfekte Haarschnitte, präzise Bartpflege und
            ein Barber-Erlebnis auf höchstem Niveau.
          </p>

          <div className="flex flex-wrap gap-5 mt-12">

            <button className="px-10 py-4 rounded-full bg-yellow-600 hover:bg-yellow-500 transition-all duration-300 text-white font-semibold shadow-xl hover:shadow-[0_0_25px_rgba(234,179,8,0.45)]">
              Termin buchen
            </button>

            <button className="px-10 py-4 rounded-full border border-white text-white hover:bg-white hover:text-black transition-all duration-300">
              Preise ansehen
            </button>

          </div>

        </div>

        {/* Rechte Karte */}
        <div className="hidden lg:block">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 w-[330px] shadow-2xl">

            <div className="text-yellow-500 text-5xl">
              ★★★★★
            </div>

            <h3 className="mt-4 text-3xl text-white font-bold">
              4.9
            </h3>

            <p className="text-gray-300">
              Über 500 zufriedene Kunden
            </p>

            <div className="border-t border-white/20 my-6"></div>

            <h4 className="text-white font-semibold text-lg">
              Öffnungszeiten
            </h4>

            <div className="mt-4 space-y-3 text-gray-300">

              <div className="flex justify-between">
                <span>Montag - Freitag</span>
                <span>09:00 - 19:00</span>
              </div>

              <div className="flex justify-between">
                <span>Samstag</span>
                <span>09:00 - 18:00</span>
              </div>

              <div className="flex justify-between">
                <span>Sonntag</span>
                <span>Geschlossen</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center animate-bounce">

        <p className="uppercase tracking-[0.35em] text-white text-xs">
          Scroll
        </p>

        <div className="text-3xl text-white mt-2">
          ↓
        </div>

      </div>

    </section>
  );
};

export default Hero;