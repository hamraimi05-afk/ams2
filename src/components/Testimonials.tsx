import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Jean K.",
    role: "Propriétaire d'un Toyota RAV4",
    content:
      "Excellent service chez AMS AUTO. L'équipe m'a bien conseillé et j'ai trouvé le SUV parfait pour ma famille. Je recommande vivement !",
    rating: 5,
  },
  {
    id: 2,
    name: "Marie D.",
    role: "Propriétaire d'une GAC GS3",
    content:
      "Très professionnel et à l'écoute. Le processus d'achat a été rapide et transparent. Ma GAC GS3 est exactement ce que je recherchais.",
    rating: 5,
  },
  {
    id: 3,
    name: "Paul A.",
    role: "Propriétaire d'un Infiniti QX80",
    content:
      "Je cherchais un véhicule premium et AMS AUTO a dépassé mes attentes. Qualité du service et du véhicule au rendez-vous.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-[#0084A8]/10 px-4 py-1.5 text-sm font-semibold text-[#0084A8]">
            Témoignages
          </span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Ce que disent nos clients
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            La satisfaction de nos clients est notre meilleure publicité.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl bg-white p-8 shadow-lg"
            >
              <Quote
                size={40}
                className="absolute right-6 top-6 text-slate-100"
              />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mb-6 leading-relaxed text-slate-600">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0084A8] to-[#E30613] text-sm font-bold text-white">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-bold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
