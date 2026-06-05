import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Search, Compass, ShieldCheck } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Premier contact',
    description:
      'Un échange confidentiel pour comprendre votre situation et répondre à vos premières questions.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Analyse de votre situation',
    description:
      'Examen attentif de votre dossier et identification des enjeux juridiques et humains.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Définition de la stratégie',
    description:
      'Élaboration d\'un plan d\'action clair, adapté à vos objectifs et à votre réalité familiale.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Accompagnement et défense de vos intérêts',
    description:
      'Suivi rigoureux de votre dossier, négociations, médiation ou représentation devant les tribunaux.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="accompagnement" className="bg-beige/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              Accompagnement
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl lg:text-5xl">
              Un accompagnement clair à chaque étape
            </h2>
          </motion.div>

          <div className="relative hidden lg:block">
            <div className="absolute left-1/2 top-0 h-full w-px bg-sage/20" />

            <div className="space-y-16">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className={`relative flex items-center gap-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-16 text-right' : 'pl-16'}`}>
                    <span className="text-xs font-medium uppercase tracking-[0.25em] text-copper">
                      Étape {step.number}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-anthracite lg:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-anthracite/65">
                      {step.description}
                    </p>
                  </div>

                  <div className="absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-sage bg-cream" />

                  <div className={`w-1/2 ${index % 2 === 0 ? 'pl-16' : 'pr-16'}`}>
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-sage/10 text-sage">
                      <step.icon size={32} strokeWidth={1.5} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-6 lg:hidden">
              {steps.map((step) => (
                <motion.div
                  key={`mobile-${step.number}`}
                  variants={fadeUp}
                  className="flex gap-5 rounded-2xl bg-cream p-6 shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <step.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-copper">
                      Étape {step.number}
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-anthracite">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-anthracite/65">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
