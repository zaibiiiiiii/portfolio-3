import { useTheme } from '../Theme/ThemeContext';
import LinkPreview from '../Motion/LinkPreview';
import { openWork } from '../../utils/data';
import './OpenWork.css';

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const OpenWork = () => {
  const { theme } = useTheme();
  const dark = theme === 'dark';

  // Embed colors match the page surfaces exactly, so the widget reads as
  // part of the page instead of a pasted-in card.
  const colors = dark
    ? { bg: '0a0f11', text: '9fb0aa', accent: '66c9ae' }
    : { bg: 'f5f4f0', text: '47564f', accent: '0a5462' };

  const graphUrl =
    `https://github-readme-activity-graph.vercel.app/graph?username=${openWork.username}` +
    `&bg_color=${colors.bg}&color=${colors.text}&line=${colors.accent}&point=${colors.accent}` +
    `&area_color=${colors.accent}&hide_border=true&hide_title=true`;

  return (
    <section id="openwork" className="openwork">
      <div className="openwork__inner">
        <header className="openwork__header" data-reveal>
          <p className="section-label">
            <span className="section-label__index" aria-hidden="true">05</span>
            Open work
          </p>
          <h2 className="section-title">Code in the open</h2>
          <p className="section-subtitle">
            Live from GitHub — the contribution history and the public projects that sit
            alongside the client work.
          </p>
        </header>

        <a
          className="openwork__graph"
          data-reveal
          data-reveal-delay="80"
          href={openWork.profileUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open zaibiiiiiii's GitHub profile (opens in new tab)"
        >
          <img
            src={graphUrl}
            alt={`Contribution graph for ${openWork.username} on GitHub`}
            loading="lazy"
            width="100%"
          />
        </a>

        <ul className="openwork__repos">
          {openWork.repos.map((repo, index) => (
            <li key={repo.name} data-reveal data-reveal-delay={120 + index * 60}>
              <LinkPreview repo={`${openWork.username}/${repo.name}`} href={repo.url}>
                <a className="openwork__repo" href={repo.url} target="_blank" rel="noreferrer">
                  <span className="openwork__repo-name">{repo.name}</span>
                  <span className="openwork__repo-description">{repo.description}</span>
                  <span className="openwork__repo-meta">
                    {repo.language}
                    <ExternalIcon />
                  </span>
                </a>
              </LinkPreview>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default OpenWork;
