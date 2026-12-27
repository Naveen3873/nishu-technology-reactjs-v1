import { useState } from 'react';
import { BUSINESS_TYPES, EMAIL, GITHUB, PHONE, PHONE_LINK, whatsappLink } from '../data';

export default function Contact() {
  const [form, setForm] = useState({ name: '', type: BUSINESS_TYPES[0], need: '' });
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const name = form.name.trim();
  const need = form.need.trim();
  const message = `Hi NISHU, ${name ? `I am ${name}. ` : ''}My business: ${form.type}.${need ? ` I need: ${need}` : ''}`;

  return (
    <section className="pad contact" id="contact">
      <div className="wrap">
        <div>
          <h2>Tell us about your business</h2>
          <p>Fill in three things and send them on WhatsApp. Or call us directly.</p>
          <address>
            Phone and WhatsApp: <a href={PHONE_LINK}>{PHONE}</a><br />
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
            GitHub: <a href={GITHUB} target="_blank" rel="noopener noreferrer">github.com/Naveen3873</a>
          </address>
        </div>
        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <label>Your name<input value={form.name} onChange={update('name')} autoComplete="name" /></label>
          <label>Business type
            <select value={form.type} onChange={update('type')}>
              {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>What do you need?<textarea rows="3" value={form.need} onChange={update('need')} placeholder="Example: a website with my product photos" /></label>
          <a className="btn" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
          <small>This opens WhatsApp with your message typed. Press send there.</small>
        </form>
      </div>
    </section>
  );
}
