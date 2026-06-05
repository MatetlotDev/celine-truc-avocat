import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const badges = [
  'Droit de la famille',
  'Accompagnement personnalisé',
  'Région de Tinlot et alentours',
];

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-20">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-5 lg:pr-4"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-copper"
            >
              Avocate en droit de la famille
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl font-normal leading-[1.15] text-anthracite text-balance sm:text-5xl lg:text-[3.25rem]"
            >
              Vous accompagner avec clarté dans les moments qui comptent.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-base leading-relaxed text-anthracite/70 lg:text-lg"
            >
              Maître Céline Truc vous conseille et vous défend avec écoute, rigueur
              et humanité dans toutes les questions liées au droit de la famille.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3.5 text-sm font-medium text-cream transition-all hover:bg-sage/90 hover:shadow-lg"
              >
                Prendre rendez-vous
                <ArrowRight size={16} />
              </a>
              <a
                href="#domaines"
                className="inline-flex items-center gap-2 rounded-full border border-beige bg-cream px-7 py-3.5 text-sm font-medium text-anthracite transition-all hover:border-sage/40 hover:bg-beige/30"
              >
                Découvrir mes domaines d'expertise
              </a>
            </motion.div>
            <motion.ul variants={fadeUp} className="mt-10 flex flex-col gap-3">
              {badges.map((badge) => (
                <li key={badge} className="flex items-center gap-3 text-sm text-anthracite/75">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {badge}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className="relative lg:col-span-7"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -left-6 -top-6 hidden h-full w-full rounded-3xl bg-beige/60 lg:block" />
              <div className="absolute -bottom-6 -right-6 hidden h-48 w-48 rounded-full bg-sage/10 lg:block" />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-anthracite/10 lg:rounded-3xl">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80"
                  alt="Maître Céline Truc dans son cabinet"
                  className="aspect-[4/5] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-[4/3]"
                  width={1200}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
