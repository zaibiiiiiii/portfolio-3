import { skillGroups } from '../../utils/data';
import './Ticker.css';

/**
 * Skills ticker (ReactBits Ticker pattern, rebuilt for this design
 * system). One seamless row of the tools used in production, mono
 * labels, slow drift, pauses on hover and for reduced motion.
 */
const Ticker = () => {
  const skills = [...new Set(skillGroups.flatMap((group) => group.skills))];

  const row = (hidden) => (
    <ul className={`ticker__row${hidden ? ' ticker__row--clone' : ''}`} aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <li key={skill} className="ticker__item">
          {skill}
          <span className="ticker__dot" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ticker" aria-label="Tools I work with">
      {row(false)}
      {row(true)}
    </div>
  );
};

export default Ticker;
