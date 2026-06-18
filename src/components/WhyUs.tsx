import { motion } from "framer-motion";
import { Shield, HandCoins, ThumbsUp, Truck } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Sécurité garantie",
    description:
      "Chaque véhicule est minutieusement inspecté pour garantir votre sécurité et votre sérénité.",
  },
  {
    icon: HandCoins,
    title: "Prix compétitifs",
    description:
      "Des tarifs justes et transparents, avec des options adaptées à différents budgets.",
  },
  {
    icon: ThumbsUp,
    title: "Service client attentif",
    description:
      "Une équipe à l'écoute, disponible pour vous conseiller avant, pendant et après votre achat.",
  },
  {
    icon: Truck,
    title: "Livraison simplifiée",
    description:
      "Nous vous accompagnons jusqu'à la remise des clés et au-delà, en toute simplicité.",
  },
];

export function WhyUs() {
  return (
    <section className="section-padding bg-[#0084A8]">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Pourquoi choisir AMS AUTO ?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/80">
            Nous mettons tout en œuvre pour vous offrir une expérience
            d'achat automobile simple, transparente et satisfaisante.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0084A8] shadow-lg">
                <reason.icon size={32} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
