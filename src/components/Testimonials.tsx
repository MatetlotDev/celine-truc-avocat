import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const testimonials = [
  {
    name: 'Marie L.',
    text: "J'ai été accompagnée avec beaucoup de douceur pendant mon divorce. Maître Truc a su m'expliquer chaque étape sans jargon, et m'a rassurée quand j'en avais le plus besoin.",
  },
  {
    name: 'Philippe D.',
    text: "Pour la garde de mes enfants, j'avais besoin de quelqu'un qui comprenne l'enjeu humain derrière le juridique. L'écoute et la disponibilité ont fait toute la différence.",
  },
  {
    name: 'Sandrine V.',
    text: "La succession de mes parents semblait insurmontable. Grâce à un accompagnement structuré et patient, nous avons pu régler la situation en famille, sans conflit ouvert.",
  },
  {
    name: 'Julien M.',
    text: "La médiation familiale proposée par Maître Truc nous a permis de trouver un accord sur la pension alimentaire sans passer par un procès long et coûteux.",
  },
  {
    name: 'Émilie R.',
    text: "Dans le cadre d'une procédure d'adoption, j'ai apprécié la clarté des explications et le suivi attentif à chaque phase. On se sent vraiment accompagné, pas jugé.",
  },
  {
    name: 'Christophe B.',
    text: "Professionnelle, humaine et réactive. Maître Truc a défendu mes intérêts lors d'une séparation complexe tout en privilégiant le dialogue quand c'était possible.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-copper" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-beige/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-14 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              Témoignages
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl">
              Ce que disent mes clients
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-anthracite/60">
              Des clients satisfaits nous recommandent pour notre écoute et notre disponibilité.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <motion.blockquote
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="relative flex flex-col rounded-2xl bg-cream p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <Quote
                  size={28}
                  className="absolute right-6 top-6 text-sage/15"
                  strokeWidth={1}
                />
                <Stars />
                <p className="mt-5 flex-1 text-sm italic leading-relaxed text-anthracite/70">
                  « {t.text} »
                </p>
                <footer className="mt-6 border-t border-beige pt-5">
                  <cite className="not-italic text-sm font-medium text-anthracite">
                    {t.name}
                  </cite>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
