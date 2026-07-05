import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
} from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="kontakt"
      className="bg-[#0B0B0B] py-24 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] lg:tracking-[0.45em] text-yellow-500 font-semibold text-xs sm:text-sm">
            Kontakt
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5">
            Besuche unseren Salon
          </h2>

          <p className="text-gray-400 mt-6 text-base sm:text-lg max-w-3xl mx-auto leading-8">
            Wir freuen uns auf deinen Besuch.
            Komm vorbei oder plane deine Route direkt über Google Maps.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mt-16 lg:mt-20">

          {/* Google Maps */}

          <motion.a
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
            href="https://www.google.com/maps/place/Attersee+Barbershop/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl overflow-hidden border border-white/10 lg:hover:border-yellow-500 transition duration-300"
          >

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2547.8094785272565!2d13.486379176258868!3d47.93422527122171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47741d00279e84af%3A0x78693a1c4b4429b4!2sAttersee%20Barbershop!5e1!3m2!1sde!2sat!4v1783158841375!5m2!1sde!2sat"
              className="w-full h-[350px] sm:h-[450px] lg:h-[600px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </motion.a>

          {/* Rechte Seite */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
            className="bg-[#141414] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10"
          >

            <div className="space-y-8">
                            <div className="flex items-start gap-4">

                <div className="bg-yellow-500 p-3 rounded-xl shrink-0">
                  <MapPin className="text-black" size={22} />
                </div>

                <div>

                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Attersee Barber Shop
                  </h3>

                  <p className="text-gray-400 mt-2 leading-7">
                    Attergaustraße 43
                    <br />
                    4880 St. Georgen im Attergau
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="bg-yellow-500 p-3 rounded-xl shrink-0">
                  <Phone className="text-black" size={22} />
                </div>

                <div>

                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Telefon
                  </h3>

                  <a
                    href="tel:+436766401039"
                    className="text-gray-400 hover:text-yellow-500 transition mt-2 inline-block"
                  >
                    +43 676 640 1039
                  </a>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="bg-yellow-500 p-3 rounded-xl shrink-0">
                  <Mail className="text-black" size={22} />
                </div>

                <div>

                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    E-Mail
                  </h3>

                  <a
                    href="mailto:info@atterseebarber.at"
                    className="text-gray-400 hover:text-yellow-500 transition mt-2 inline-block break-all"
                  >
                    info@atterseebarber.at
                  </a>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="bg-yellow-500 p-3 rounded-xl shrink-0">
                  <Clock className="text-black" size={22} />
                </div>

                <div>

                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Öffnungszeiten
                  </h3>

                  <div className="text-gray-400 mt-2 space-y-1">

                    <p>Mo – Fr: 09:00 – 19:00</p>
                    <p>Sa: 09:00 – 18:00</p>
                    <p>So: Geschlossen</p>

                  </div>

                </div>

              </div>

            </div>

            <a
              href="https://maps.app.goo.gl/Yet9xzeZxEh8voTZ8"
              target="_blank"
              rel="noopener noreferrer"
              className="
              mt-10
              w-full
              sm:w-auto
              inline-flex
              items-center
              justify-center
              gap-3
              bg-yellow-600
              hover:bg-yellow-500
              hover:shadow-[0_0_30px_rgba(234,179,8,.4)]
              transition-all
              duration-300
              px-8
              py-4
              rounded-full
              text-white
              font-semibold
              "
            >

              <Navigation size={20} />

              Route planen

            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Contact;