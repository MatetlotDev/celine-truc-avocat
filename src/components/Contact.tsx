import { FormEvent, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { fadeUp, stagger } from '../lib/motion';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-beige/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-14">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-copper">
              Contact
            </p>
            <h2 className="font-serif text-3xl text-anthracite sm:text-4xl lg:text-5xl">
              Prenons contact
            </h2>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div variants={fadeUp} className="space-y-8">
              <div className="space-y-6">
                <a
                  href="tel:+3243304567"
                  className="flex items-start gap-4 rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-anthracite/50">
                      Téléphone
                    </p>
                    <p className="mt-1 text-anthracite">+32 4 330 45 67</p>
                  </div>
                </a>

                <a
                  href="mailto:contact@truc-avocat.be"
                  className="flex items-start gap-4 rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-anthracite/50">
                      Email
                    </p>
                    <p className="mt-1 text-anthracite">contact@truc-avocat.be</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl bg-cream p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-anthracite/50">
                      Adresse
                    </p>
                    <p className="mt-1 text-anthracite">
                      Rue des Tilleuls 14
                      <br />
                      4557 Tinlot, Belgique
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl shadow-sm">
                <iframe
                  title="Localisation du cabinet à Tinlot"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10150!2d5.366!3d50.483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c0f8e8e8e8e8e8%3A0x0!2sTinlot%2C%20Belgique!5e0!3m2!1sfr!2sbe!4v1700000000000!5m2!1sfr!2sbe"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              {submitted ? (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl bg-cream p-10 text-center shadow-sm">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/10 text-sage">
                    <Send size={24} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-anthracite">
                    Message envoyé
                  </h3>
                  <p className="mt-3 max-w-sm text-sm text-anthracite/60">
                    Merci pour votre message. Je vous répondrai dans les meilleurs délais.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-cream p-8 shadow-sm lg:p-10"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-anthracite/50">
                        Nom
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full rounded-xl border border-beige bg-cream px-4 py-3 text-sm text-anthracite outline-none transition-colors focus:border-sage"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-anthracite/50">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full rounded-xl border border-beige bg-cream px-4 py-3 text-sm text-anthracite outline-none transition-colors focus:border-sage"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="phone" className="mb-2 block text-xs font-medium uppercase tracking-wider text-anthracite/50">
                        Téléphone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="w-full rounded-xl border border-beige bg-cream px-4 py-3 text-sm text-anthracite outline-none transition-colors focus:border-sage"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="subject" className="mb-2 block text-xs font-medium uppercase tracking-wider text-anthracite/50">
                        Sujet
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="w-full rounded-xl border border-beige bg-cream px-4 py-3 text-sm text-anthracite outline-none transition-colors focus:border-sage"
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="divorce">Divorce ou séparation</option>
                        <option value="garde">Garde et autorité parentale</option>
                        <option value="pension">Pension alimentaire</option>
                        <option value="adoption">Adoption</option>
                        <option value="succession">Succession</option>
                        <option value="mediation">Médiation familiale</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-wider text-anthracite/50">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="w-full resize-none rounded-xl border border-beige bg-cream px-4 py-3 text-sm text-anthracite outline-none transition-colors focus:border-sage"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-8 py-4 text-sm font-medium text-cream transition-all hover:bg-sage/90 hover:shadow-lg sm:w-auto"
                  >
                    Envoyer le message
                    <Send size={16} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
