export default function PhonePreview({ sample }) {
  return (
    <div>
      <div className="phone">
        <div className="screen" aria-live="polite" style={{ '--a': sample.color, '--soft': sample.soft }}>
          <div className="bar"><span>{sample.name}</span><i /></div>
          <div className="art">
            <b>{sample.head}</b>
            <svg viewBox="0 0 100 100" fill="#fff" aria-hidden="true">
              <ellipse cx="50" cy="22" rx="14" ry="22" />
              <ellipse cx="50" cy="78" rx="14" ry="22" />
              <ellipse cx="22" cy="50" rx="22" ry="14" />
              <ellipse cx="78" cy="50" rx="22" ry="14" />
              <circle cx="50" cy="50" r="13" />
            </svg>
          </div>
          <div className="items">
            {sample.items.map(([title, action]) => (
              <div className="item" key={title}>{title}<span>{action}</span></div>
            ))}
          </div>
          <div className="wa">{sample.button}</div>
        </div>
      </div>
      <p className="cap">Sample design, not a client website.</p>
    </div>
  );
}
