import { motion } from "framer-motion";
import { ChevronRight, Phone, Calendar } from "lucide-react";

export function Hero() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="accueil"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-slate-900"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/31225418/pexels-photo-31225418.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt="SUV de luxe dans un showroom moderne"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-[#0084A8]/20 blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 h-48 w-48 rounded-full bg-[#E30613]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 lg:px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#E30613]" />
            <span className="text-sm font-medium text-white">
              Concessionnaire automobile au Bénin
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Trouvez le véhicule de vos{" "}
            <span className="text-[#0084A8]">rêves</span> chez AMS AUTO
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            Votre partenaire automobile de confiance au Carrefour Saint Rita.
            Nous vous proposons une sélection rigoureuse de véhicules neufs et
            d'occasion, avec un service personnalisé et transparent.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={() => handleScroll("#vehicules")}
              className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E30613] to-[#ff2d3d] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-red-500/30 transition-all hover:shadow-xl hover:shadow-red-500/40"
            >
              Découvrir nos véhicules
              <ChevronRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <a
              href="https://wa.me/2290155919696"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/20"
            >
              <Calendar size={20} />
              Prendre rendez-vous
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-slate-300"
          >
            <a
              href="tel:+2290155919696"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={18} className="text-[#0084A8]" />
              <span className="font-medium">+229 01 55 91 96 96</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-7 rounded-full border-2 border-white/30 p-1"
        >
          <div className="h-2 w-full rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
