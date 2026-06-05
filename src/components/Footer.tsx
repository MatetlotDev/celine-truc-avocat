import { Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-beige bg-cream py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl text-anthracite">Maître Céline Truc</p>
            <p className="mt-2 text-sm text-anthracite/50">
              Avocate en droit de la famille
              <br />
              Rue des Tilleuls 14, 4557 Tinlot
              <br />
              <a href="tel:+3243304567" className="transition-colors hover:text-copper">
                +32 4 330 45 67
              </a>
              {' · '}
              <a href="mailto:contact@truc-avocat.be" className="transition-colors hover:text-copper">
                contact@truc-avocat.be
              </a>
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-end">
            <nav className="flex gap-6 text-sm text-anthracite/50">
              <a href="#" className="transition-colors hover:text-copper">
                Mentions légales
              </a>
              <a href="#" className="transition-colors hover:text-copper">
                Politique de confidentialité
              </a>
            </nav>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-beige text-anthracite/50 transition-all hover:border-sage hover:text-sage"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-anthracite/35">
          &copy; {new Date().getFullYear()} Maître Céline Truc. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
