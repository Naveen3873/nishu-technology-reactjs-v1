import { SERVICES, EXPERIENCE, STEPS, TOOLS, FAQ } from '../data';

export function Services() {
  return (
    <section className="pad" id="services">
      <div className="wrap">
        <h2>What we can build for you</h2>
        <p>Start with the one thing that brings you customers. Add the rest when you need it.</p>
        <div className="svc">
          {SERVICES.map(([title, text, benefit]) => (
            <article key={title}><h3>{title}</h3><p>{text}</p><strong>{benefit}</strong></article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="pad exp" id="experience">
      <div className="wrap">
        <div>
          <h2>Built on real software experience</h2>
          <p>More than five years of work on backend systems, web applications and financial applications, now put to work for your business.</p>
        </div>
        <dl>
          {EXPERIENCE.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="pad" id="process">
      <div className="wrap">
        <h2>How we work</h2>
        <p>You know the work, price and date before anything starts.</p>
        <ol className="steps">
          {STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="pad about" id="about">
      <div className="wrap">
        <div>
          <h2>You talk to the person who builds it</h2>
          <p>I am Naveen K, a senior software developer in Madurai with 5+ years of experience. I work with you directly, from the first call to delivery.</p>
          <dl className="tools">
            {TOOLS.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <div>
          <h3>Common questions</h3>
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
