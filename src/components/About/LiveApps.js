import { personalInfo, projects } from '../../utils/data';
import './LiveApps.css';

/**
 * Live apps card — replaces the decorative route map with
 * something a visitor can act on: the actual store listings
 * for the two shipped Novus apps, plus availability status.
 * Every link here is real and verifiable.
 */
const LiveApps = () => {
  const liveApps = projects.filter((project) => project.storeLinks);

  return (
    <figure className="live-apps">
      <figcaption className="live-apps__title">Live on the stores</figcaption>

      <ul className="live-apps__list">
        {liveApps.map((app) => (
          <li key={app.id} className="live-apps__app">
            <span className="live-apps__name">{app.name}</span>
            <span className="live-apps__links">
              <a href={app.storeLinks.ios} target="_blank" rel="noreferrer" className="live-apps__store">
                App Store
              </a>
              <a href={app.storeLinks.android} target="_blank" rel="noreferrer" className="live-apps__store">
                Google Play
              </a>
            </span>
          </li>
        ))}
      </ul>

      <p className="live-apps__status">
        <span className="live-apps__status-dot" aria-hidden="true" />
        {personalInfo.availability} · Replies within 24 hours.
      </p>
    </figure>
  );
};

export default LiveApps;
