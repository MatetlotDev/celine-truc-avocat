import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

const faqs = [
  {
    question: 'Comment se déroule un premier rendez-vous ?',
    answer:
      "Lors du premier rendez-vous, nous prenons le temps d'échanger sur votre situation en toute confidentialité. J'écoute votre récit, réponds à vos questions et vous présente les options juridiques possibles. Ce premier échange dure généralement une heure.",
  },
  {
    question: 'Quels documents apporter ?',
    answer:
      "Apportez tout document en lien avec votre situation : acte de mariage, jugements antérieurs, correspondances, contrats, actes notariés, attestations de revenus, etc. Si vous n'êtes pas certain de ce qui est utile, je vous guiderai lors de la prise de rendez-vous.",
  },
  {
    question: 'Intervenez-vous uniquement dans la région de Tinlot ?',
    answer:
      "Mon cabinet est situé à Tinlot et j'accueille principalement une clientèle de la région liégeoise et namuroise — Tinlot, Ouffet, Huy, Amay, Andenne et environs. Pour les dossiers relevant d'autres juridictions, je peux également intervenir selon les besoins du dossier.",
  },
  {
    question: 'Quels sont vos honoraires ?',
    answer:
      "Mes honoraires sont communiqués en toute transparence dès le premier rendez-vous. Selon la nature du dossier, je propose une consultation ponctuelle, un forfait ou une facturation au temps passé. Une convention d'honoraires vous est remise avant tout engagement.",
  },
  {
    question: 'Puis-je privilégier une solution amiable ?',
    answer:
      "Absolument. Lorsque la situation le permet, je privilégie la négociation et la médiation familiale pour trouver des solutions durables, moins conflictuelles et souvent plus rapides qu'une procédure judiciaire.",
  },
  {
    question: 'Comment prendre rendez-vous ?',
    answer:
      "Vous pouvez me contacter par téléphone au +32 4 330 45 67, par e-mail à contact@truc-avocat.be, ou via le formulaire de contact sur cette page. Je vous propose un créneau dans les meilleurs délais.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              Questions fréquentes
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl">FAQ</h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={faq.question}
                  variants={fadeUp}
                  className="overflow-hidden rounded-2xl border border-beige bg-cream"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg text-anthracite">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage/10 text-sage">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="border-t border-beige px-6 pb-5 pt-2 text-sm leading-relaxed text-anthracite/65">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
