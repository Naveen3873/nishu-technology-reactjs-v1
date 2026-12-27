import { NAV } from '../data';

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <g fill="#f4b400">
              <ellipse cx="16" cy="7" rx="4.5" ry="7" />
              <ellipse cx="16" cy="25" rx="4.5" ry="7" />
              <ellipse cx="7" cy="16" rx="7" ry="4.5" />
              <ellipse cx="25" cy="16" rx="7" ry="4.5" />
            </g>
            <circle cx="16" cy="16" r="4.5" fill="#fff" />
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
