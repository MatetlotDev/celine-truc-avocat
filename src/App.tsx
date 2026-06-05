import DemoBanner from './components/DemoBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import Values from './components/Values';
import Domains from './components/Domains';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <DemoBanner />
      <Header />
      <main>
        <Hero />
        <Values />
        <Domains />
        <Process />
        <About />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
