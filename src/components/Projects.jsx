import { PROJECTS } from '../data';
import finance from '../assets/finance-tracker.webp';
import bike from '../assets/bike.webp';
import chatbot from '../assets/chatbot.webp';
import employee from '../assets/employee.webp';

const IMAGES = { finance, bike, chatbot, employee };

export default function Projects() {
  return (
    <section className="pad" id="projects">
      <div className="wrap">
        <h2>Projects I have built</h2>
        <p>Screens show sample data.</p>
        <div className="work">
          {PROJECTS.map((p) => (
            <article key={p.title}>
              {p.image && <img src={IMAGES[p.image]} alt={p.alt} loading="lazy" />}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.tech && <strong>{p.tech}</strong>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
