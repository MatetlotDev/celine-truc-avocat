import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, stagger } from '../lib/motion';

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="apropos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
        >
          <motion.div variants={fadeUp} className="relative">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl bg-beige/50 lg:-bottom-6 lg:-left-6" />
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1598554747439-5dca2067f830?w=800&q=80"
                alt="Maître Céline Truc, avocate en droit de la famille"
                className="aspect-[4/5] w-full object-cover"
                width={800}
                height={1000}
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              À propos
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl lg:text-5xl">
              Une approche humaine du droit
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-anthracite/70">
              <p>
                Avocate en droit de la famille, j'accompagne les personnes confrontées à des
                moments de vie souvent délicats : séparation, recomposition familiale,
                questions relatives aux enfants ou gestion d'un patrimoine familial.
              </p>
              <p>
                Mon approche repose sur l'écoute et la proximité. Chaque dossier est unique,
                et je prends le temps de comprendre votre situation avant de vous proposer
                un chemin adapté — qu'il passe par la négociation, la médiation ou une
                procédure judiciaire.
              </p>
              <p>
                Basée dans la région de Tinlot, je reçois une clientèle locale et régionale
                qui recherche un interlocuteur disponible, attentif et capable d'expliquer
                le droit avec des mots simples. Mon objectif : vous permettre de prendre
                des décisions éclairées, dans la sérénité.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-10 inline-flex rounded-full border border-sage/30 px-7 py-3.5 text-sm font-medium text-sage transition-all hover:bg-sage hover:text-cream"
            >
              Prendre rendez-vous
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
