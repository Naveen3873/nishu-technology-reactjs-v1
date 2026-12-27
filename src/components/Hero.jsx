import { useState } from 'react';
import PhonePreview from './PhonePreview';
import { SCREENS } from '../screens';
import { PHONE, PHONE_LINK, whatsappLink } from '../data';

export default function Hero() {
  const [type, setType] = useState('Boutique');

  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>Your customers check their phone first. Be there.</h1>
          <p>We build websites, online shops and enquiry tools for small businesses. Based in Madurai, working with owners across India.</p>
          <div className="cta">
            <a className="btn sun" href={whatsappLink('Hi NISHU, I want a website for my business.')} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
            <a className="btn" href={PHONE_LINK}>Call {PHONE}</a>
          </div>
          <p className="pick">What is your business? See a sample on the phone.</p>
          <div className="chips" role="group" aria-label="Business type">
            {Object.keys(SCREENS).map((key) => (
              <button key={key} type="button" aria-pressed={key === type} onClick={() => setType(key)}>{key}</button>
            ))}
          </div>
        </div>
        <PhonePreview type={type} />
      </div>
    </section>
  );
}
