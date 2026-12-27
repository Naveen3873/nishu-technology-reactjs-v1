import Header from './components/Header';
import Hero from './components/Hero';
import { Services, Experience, Process, About } from './components/Sections';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { PHONE_LINK, whatsappLink } from './data';

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Projects />
        <Experience />
        <Process />
        <About />
        <Contact />
      </main>
      <footer>
        <div className="wrap">NISHU Technology Solutions, Madurai, Tamil Nadu. Websites and business software for small businesses across India.</div>
      </footer>
      {/* Fixed Call and WhatsApp bar, shown only on small screens */}
      <div className="dock">
        <a className="btn" href={PHONE_LINK}>Call</a>
        <a className="btn w" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </>
  );
}
