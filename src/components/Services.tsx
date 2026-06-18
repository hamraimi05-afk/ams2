import { motion } from "framer-motion";
import { Car, Wrench, FileCheck, HeadphonesIcon, ShieldCheck, Clock } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Vente de véhicules",
    description:
      "Large choix de véhicules neufs et d'occasion rigoureusement sélectionnés pour leur qualité et leur fiabilité.",
  },
  {
    icon: HeadphonesIcon,
    title: "Conseil personnalisé",
    description:
      "Nos experts vous accompagnent dans le choix du véhicule adapté à votre budget et à vos besoins quotidiens.",
  },
  {
    icon: FileCheck,
    title: "Assistance administrative",
    description:
      "Nous vous aidons dans toutes les démarches administratives : immatriculation, assurance et documents.",
  },
  {
    icon: Wrench,
    title: "Service après-vente",
    description:
      "Bénéficiez d'un service après-vente réactif et professionnel pour l'entretien de votre véhicule.",
  },
  {
    icon: ShieldCheck,
    title: "Garantie qualité",
    description:
      "Tous nos véhicules sont inspectés et contrôlés pour vous garantir sécurité et tranquillité d'esprit.",
  },
  {
    icon: Clock,
    title: "Disponibilité rapide",
    description:
      "Profitez d'un service réactif et d'une équipe à votre écoute pour une expérience d'achat fluide.",
  },
];

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-[#E30613]/10 px-4 py-1.5 text-sm font-semibold text-[#E30613]">
            Nos prestations
          </span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Nos services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Plus qu'un simple concessionnaire, AMS AUTO vous accompagne à chaque
            étape de votre projet automobile.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0084A8]/20 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#0084A8] to-[#00a8c6] text-white shadow-lg shadow-[#0084A8]/20 transition-transform group-hover:scale-110">
                <service.icon size={28} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">
                {service.title}
              </h3>
              <p className="leading-relaxed text-slate-600">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
