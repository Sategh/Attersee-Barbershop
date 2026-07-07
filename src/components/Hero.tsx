import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Hintergrund */}

      <img
        src={hero}
        alt="Attersee Barber Shop"
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        object-[65%_top]
        lg:object-top
        "
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/40" />

      {/* Content */}

      <div className="relative z-10 max-w-7xl mx-auto min-h-screen flex items-center justify-between px-5 lg:px-8 pt-28 lg:pt-24 pb-14">

        {/* Linke Seite */}

        <div className="max-w-2xl">

          <div className="flex items-center gap-4 mb-6">

            <div className="w-14 lg:w-20 h-[2px] bg-yellow-500"></div>

            <span className="uppercase tracking-[0.3em] lg:tracking-[0.4em] text-yellow-500 text-xs sm:text-sm">
              Premium Barber Shop
            </span>

          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none">
            ATTERSEE
          </h1>

          <h2 className="mt-3 lg:mt-5 text-2xl sm:text-3xl lg:text-4xl font-light uppercase tracking-[0.18em] lg:tracking-[0.35em] text-gray-200">
            Barber Shop
          </h2>

          <p className="mt-8 max-w-xl text-base sm:text-lg lg:text-xl leading-8 lg:leading-9 text-gray-300">
            Klassische Barberkunst trifft auf moderne Styles.
            Perfekte Haarschnitte, präzise Bartpflege und
            ein Barber-Erlebnis auf höchstem Niveau.
          </p>

          {/* Buttons */}

          <div className="flex flex-col items-center sm:items-start gap-4 mt-10">

            <button
            onClick={() =>
  document
    .getElementById("kontakt")
    ?.scrollIntoView({ behavior: "smooth" })
}
              className="
              w-full
              max-w-[280px]
              bg-yellow-600
              hover:bg-yellow-500
              transition-all
              duration-300
              text-white
              font-semibold
              py-4
              rounded-full
              shadow-xl
              hover:shadow-[0_0_25px_rgba(234,179,8,.45)]
              "
            >
              Termin buchen
            </button>
                        <button
                        onClick={() =>
    document
      .getElementById("preise")
      ?.scrollIntoView({ behavior: "smooth" })
  }
              className="
              w-full
              max-w-[280px]
              border
              border-white
              text-white
              hover:bg-white
              hover:text-black
              transition-all
              duration-300
              py-4
              rounded-full
              "
            >
              Preise ansehen
            </button>

          </div>

          {/* Mobile Info Card */}

          <div className="mt-10 lg:hidden">

            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 max-auto">

              <div className="text-yellow-500 text-3xl">
                ★★★★★
              </div>

              <p className="text-white text-xl font-bold mt-3">
                Premium Barber Shop
              </p>

              <div className="border-t border-white/15 my-5"></div>

              <div className="space-y-2 text-gray-300 text-sm">

                <div className="flex justify-between">
                  <span>Mo – Fr</span>
                  <span>09:00 – 19:00</span>
                </div>

                <div className="flex justify-between">
                  <span>Sa</span>
                  <span>09:00 – 18:00</span>
                </div>

                <div className="flex justify-between">
                  <span>So</span>
                  <span>Geschlossen</span>
                </div>

              </div>

              <div className="border-t border-white/15 my-5"></div>

              <p className="text-gray-300 text-sm leading-7">
                📍 Attergaustraße 43
                <br />
                4880 St. Georgen im Attergau
              </p>

            </div>

          </div>

        </div>

        {/* Desktop Card */}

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
                <span>Montag – Freitag</span>
                <span>09:00 – 19:00</span>
              </div>

              <div className="flex justify-between">
                <span>Samstag</span>
                <span>09:00 – 18:00</span>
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

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center animate-bounce hidden lg:block">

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