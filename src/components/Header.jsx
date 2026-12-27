import { NAV } from '../data';

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#f4b400" />
            <path d="M9 24V8l14 16V8" fill="none" stroke="#161a4a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          NISHU Technology
        </a>
        <nav aria-label="Main">
          {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="btn sun" href="#contact">Get a quote</a>
        </nav>
      </div>
    </header>
  );
}
