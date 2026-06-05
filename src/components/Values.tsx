import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Ear, Eye, Shield } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const values = [
  {
    icon: Ear,
    title: 'Écoute',
    description: 'Chaque situation mérite une attention particulière.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
  },
  {
    icon: Eye,
    title: 'Transparence',
    description: 'Une information claire à chaque étape de votre dossier.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    icon: Shield,
    title: 'Engagement',
    description: 'Une défense rigoureuse de vos intérêts.',
    image: 'https://images.unsplash.com/photo-1589829545855-d10d557cf95f?w=600&q=80',
  },
];

export default function Values() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-beige/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-6 md:grid-cols-3 lg:gap-8"
        >
          {values.map((value) => (
            <motion.article
              key={value.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl bg-cream shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={value.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/40 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/95 text-sage">
                  <value.icon size={20} strokeWidth={1.5} />
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-anthracite">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-anthracite/65">
                  {value.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
