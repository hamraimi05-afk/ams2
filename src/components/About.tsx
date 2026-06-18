import { motion } from "framer-motion";
import { CheckCircle2, Users, Award, MapPin } from "lucide-react";

const strengths = [
  "Des véhicules contrôlés et garantis",
  "Un conseil honnête et transparent",
  "Des solutions adaptées à votre budget",
  "Un service après-vente de proximité",
];

const stats = [
  { icon: Users, value: "500+", label: "Clients satisfaits" },
  { icon: Award, value: "10+", label: "Années d'expérience" },
  { icon: MapPin, value: "1", label: "Adresse centrale" },
];

export function About() {
  return (
    <section id="apropos" className="section-padding bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block rounded-full bg-[#0084A8]/20 px-4 py-1.5 text-sm font-semibold text-[#0084A8]">
              Qui sommes-nous ?
            </span>
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl">
              AMS AUTO, votre partenaire automobile au Bénin
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-slate-300">
              Situé au Carrefour Saint Rita, à l'emplacement de l'ex BOA, AMS
              AUTO est un concessionnaire automobile engagé à offrir des
              véhicules de qualité et un service irréprochable à ses clients.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-slate-300">
              Que vous recherchiez un SUV familial, une citadine économique ou
              un véhicule premium, notre équipe passionnée met son expertise à
              votre service pour vous accompagner dans votre achat en toute
              confiance.
            </p>

            <ul className="mb-10 space-y-4">
              {strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-3 text-slate-200"
                >
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-[#0084A8]"
                  />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex rounded-full bg-gradient-to-r from-[#E30613] to-[#ff2d3d] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-red-500/30 transition-all hover:shadow-xl"
            >
              Nous rencontrer
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://images.pexels.com/photos/15822324/pexels-photo-15822324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000"
                alt="Showroom automobile moderne"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>

            {/* Stats overlay */}
            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon
                    size={28}
                    className="mx-auto mb-2 text-[#0084A8]"
                  />
                  <div className="text-2xl font-bold text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative badge */}
            <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-[#E30613] p-4 shadow-xl lg:block">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-xs font-medium text-white/90">
                  Engagement
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
