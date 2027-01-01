import './MacFrame.css';

/**
 * Mac laptop frame (matching the phone-frame craft of this design
 * system). Renders a captured web landing inside the screen.
 */
const MacFrame = ({ image, alt, className = '' }) => (
  <figure className={`mac ${className}`.trim()}>
    <div className="mac__lid">
      <span className="mac__camera" aria-hidden="true" />
      <img src={image} alt={alt} className="mac__screen" loading="lazy" />
    </div>
    <div className="mac__base" aria-hidden="true">
      <span className="mac__notch" />
    </div>
  </figure>
);

export default MacFrame;
