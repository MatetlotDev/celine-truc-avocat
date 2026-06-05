import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  HeartCrack,
  Baby,
  Wallet,
  Home,
  ScrollText,
  Handshake,
  ArrowUpRight,
} from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const domains = [
  {
    icon: HeartCrack,
    title: 'Divorce et séparation',
    description: 'Accompagnement amiable ou contentieux.',
  },
  {
    icon: Baby,
    title: 'Autorité parentale',
    description: 'Garde des enfants et hébergement.',
  },
  {
    icon: Wallet,
    title: 'Pension alimentaire',
    description: 'Calcul et révision.',
  },
  {
    icon: Home,
    title: 'Adoption',
    description: 'Conseil et accompagnement.',
  },
  {
    icon: ScrollText,
    title: 'Successions',
    description: 'Gestion des situations familiales complexes.',
  },
  {
    icon: Handshake,
    title: 'Médiation familiale',
    description: 'Recherche de solutions durables.',
  },
];

export default function Domains() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="domaines" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              Domaines d'intervention
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl lg:text-5xl">
              Un accompagnement adapté à chaque situation familiale
            </h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {domains.map((domain) => (
              <motion.a
                key={domain.title}
                href="#contact"
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col rounded-2xl border border-beige bg-cream p-8 transition-all hover:border-sage/30 hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage group-hover:text-cream">
                  <domain.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-anthracite lg:text-2xl">
                  {domain.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-anthracite/60">
                  {domain.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-copper opacity-0 transition-opacity group-hover:opacity-100">
                  En savoir plus
                  <ArrowUpRight size={14} />
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
