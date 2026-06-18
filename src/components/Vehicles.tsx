import { motion } from "framer-motion";
import { Fuel, Gauge, Settings2, Calendar, ArrowRight } from "lucide-react";

const vehicles = [
  {
    id: 1,
    name: "Infiniti QX80",
    year: "2025/2026",
    category: "SUV de luxe",
    image:
      "https://images.pexels.com/photos/20695258/pexels-photo-20695258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    engine: "V6 biturbo",
    power: "Plus puissant que l'ancien V8",
    transmission: "Automatique",
    consumption: "Plus efficace",
    price: "Sur demande",
    featured: true,
    description:
      "Le Infiniti QX80 2026 est équipé d'un moteur V6 biturbo qui remplace l'ancien V8, plus puissant mais surtout plus efficace.",
  },
  {
    id: 2,
    name: "Toyota RAV4",
    year: "2026",
    category: "SUV hybride",
    image:
      "https://images.pexels.com/photos/16151433/pexels-photo-16151433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    engine: "2.5L Hybrid",
    power: "226 à 236 ch",
    transmission: "Hybride AWD/FWD",
    consumption: "4,5L à 5L / 100 km",
    price: "Sur demande",
    featured: false,
    description:
      "Robustesse, technologie et efficacité avec une motorisation hybride pensée pour offrir puissance et économie au quotidien.",
  },
  {
    id: 3,
    name: "GAC GS3",
    year: "2026",
    category: "SUV compact",
    image:
      "https://images.pexels.com/photos/34144065/pexels-photo-34144065.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    engine: "Essence 1.5L Turbo",
    power: "177 ch (270 Nm)",
    transmission: "DCT automatique",
    consumption: "5,9 à 6,1L / 100 km",
    price: "Sur demande",
    featured: false,
    description:
      "Un SUV compact au design affirmé, alliant confort, performance et une consommation maîtrisée pour la ville et les longs trajets.",
  },
];

export function Vehicles() {
  return (
    <section id="vehicules" className="section-padding bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-[#0084A8]/10 px-4 py-1.5 text-sm font-semibold text-[#0084A8]">
            Notre sélection
          </span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Véhicules en vedette
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Découvrez notre gamme de véhicules soigneusement sélectionnés pour
            répondre à tous vos besoins et budgets.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {vehicles.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="img-zoom relative aspect-[4/3]">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.name} ${vehicle.year}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-[#0084A8] px-3 py-1 text-xs font-bold text-white">
                    {vehicle.category}
                  </span>
                </div>
                {vehicle.featured && (
                  <div className="absolute right-4 top-4">
                    <span className="rounded-full bg-[#E30613] px-3 py-1 text-xs font-bold text-white">
                      Populaire
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm text-slate-500">{vehicle.year}</p>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700">
                    {vehicle.price}
                  </span>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  {vehicle.description}
                </p>

                <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Settings2 size={16} className="text-[#0084A8]" />
                    <span>{vehicle.engine}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Gauge size={16} className="text-[#0084A8]" />
                    <span>{vehicle.power}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar size={16} className="text-[#0084A8]" />
                    <span>{vehicle.transmission}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Fuel size={16} className="text-[#0084A8]" />
                    <span>{vehicle.consumption}</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/2290155919696?text=Bonjour,%20je%20suis%20intéressé%20par%20le%20${encodeURIComponent(
                    vehicle.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition-all hover:bg-[#0084A8]"
                >
                  Demander des informations
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="https://wa.me/2290155919696"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#0084A8] transition-colors hover:text-[#E30613]"
          >
            <span className="font-semibold">Voir tous nos véhicules disponibles</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
