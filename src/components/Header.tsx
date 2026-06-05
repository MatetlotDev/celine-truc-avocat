import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: "Domaines d'intervention", href: '#domaines' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Accompagnement', href: '#accompagnement' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-10 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#accueil" className="group">
          <span className="font-serif text-xl font-medium tracking-wide text-anthracite transition-colors group-hover:text-sage lg:text-2xl">
            Maître Céline Truc
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-anthracite/70 transition-colors hover:text-copper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-sage px-6 py-2.5 text-sm font-medium text-cream transition-all hover:bg-sage/90 hover:shadow-md lg:inline-flex"
        >
          Prendre rendez-vous
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-beige text-anthracite lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-beige bg-cream lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Navigation mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-anthracite/80 transition-colors hover:bg-beige/50 hover:text-anthracite"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 rounded-full bg-sage px-6 py-3 text-center text-sm font-medium text-cream"
              >
                Prendre rendez-vous
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
