import { renderToString } from 'react-dom/server';
import App from './App';
import { EMAIL, FAQ, SERVICES } from './data';

export const render = () => renderToString(<App />);

// Structured data that tells search engines who we are and what we offer.
export const schema = (url) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${url}#business`,
      name: 'NISHU Technology Solutions',
      url,
      image: `${url}og.png`,
      logo: `${url}logo-512.png`,
      telephone: '+919952440512',
      email: EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Madurai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
      areaServed: ['Madurai', 'Tamil Nadu', 'India'],
      sameAs: ['https://www.instagram.com/nishu_technology/'],
      makesOffer: SERVICES.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
});
