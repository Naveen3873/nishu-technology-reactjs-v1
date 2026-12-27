import { PROJECTS } from '../data';
import finance from '../assets/finance-tracker.webp';
import bike from '../assets/bike.webp';
import chatbot from '../assets/chatbot.webp';
import employee from '../assets/employee.webp';
import store from '../assets/store.webp';
import billing from '../assets/billing.webp';

const IMAGES = { finance, bike, chatbot, employee, store, billing };

export default function Projects() {
  return (
    <section className="pad" id="projects">
      <div className="wrap">
        <h2>Projects I have built</h2>
        <p>Screens show sample data. Design previews are marked.</p>
        <div className="work">
          {PROJECTS.map((p) => (
            <article key={p.title}>
              {p.image && <img src={IMAGES[p.image]} alt={p.alt} loading="lazy" />}
              <h3>{p.title}</h3>
              {p.preview && <small>Design preview</small>}
              <p>{p.text}</p>
              {p.tech && <strong>{p.tech}</strong>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
