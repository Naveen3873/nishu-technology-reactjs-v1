import { SCREENS } from '../screens';
import '../screens.css';

export default function PhonePreview({ type }) {
  return (
    <div>
      <div className="phone">
        <div className={`screen s-${type.toLowerCase()}`} aria-live="polite" dangerouslySetInnerHTML={{ __html: SCREENS[type] }} />
      </div>
      <p className="cap">Sample design, not a client website.</p>
    </div>
  );
}
