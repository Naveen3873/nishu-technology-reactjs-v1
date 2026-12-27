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
      {/* Floating Call and WhatsApp icons on small screens, above the hosting badge */}
      <div className="dock">
        <a className="fab call" href={PHONE_LINK} aria-label="Call us">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
        </a>
        <a className="fab chat" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.500a8.500 8.500 0 0 1-12.500 7.500L3 21l2-5.500A8.500 8.500 0 1 1 21 11.500z" /><path d="M8.500 10h8M8.500 13.500h5" /></svg>
        </a>
      </div>
    </>
  );
}
