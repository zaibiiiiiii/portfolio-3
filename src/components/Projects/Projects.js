import { useState } from 'react';
import { projects, webProjects } from '../../utils/data';
import LinkPreview from '../Motion/LinkPreview';
import Tilt3D from '../Motion/Tilt3D';
import CaseModal from './CaseModal';
import { ExternalIcon, imageMap } from './caseMedia';
import './Projects.css';

const coverMap = {
  control: imageMap.control[4],
  pro: imageMap.pro[0],
  rayan: imageMap.rayan[0],
};

const optimaSteps = ['ground', 'route', 'plan', 'sandbox', 'QA'];

const CaseCard = ({ project, onOpen, index }) => {
  const tilt = Tilt3D({ maxDeg: 6 });
  const cover = coverMap[project.imageSet];

  return (
    <button
      type="button"
      className="case-card"
      data-reveal
      data-reveal-delay={index * 60}
      onClick={() => onOpen(project)}
      aria-label={`Open ${project.name} case study`}
    >
      <span className="case-card__tilt" {...tilt.handlers} style={tilt.style}>
        {cover ? (
          <img src={cover} alt={`${project.name} app screen`} className="case-card__image" loading="lazy" />
        ) : (
          <span className="case-card__console" aria-hidden="true">
            {optimaSteps.map((step, stepIndex) => (
              <span key={step} className="case-card__console-line">
                {String(stepIndex + 1).padStart(2, '0')} {step}
              </span>
            ))}
          </span>
        )}
        <span className="case-card__name">{project.name}</span>
        <span className="case-card__tag">{project.cardTag || project.category}</span>
      </span>
    </button>
  );
};

const Projects = () => {
  const [activeCase, setActiveCase] = useState(null);
  const featured = projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder || a.id) - (b.featuredOrder || b.id));
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="projects">
      <div className="projects__inner">
        <div className="projects__header" data-reveal>
          <p className="section-label">
            <span className="section-label__index" aria-hidden="true">04</span>
            Work
          </p>
          <h2 className="section-title">Tap a case. Everything else waits inside.</h2>
        </div>

        <div className="projects__rail" aria-label="Case studies">
          {[0, 1].map((clone) => (
            <div
              key={clone}
              className="projects__rail-row"
              aria-hidden={clone === 1 || undefined}
            >
              {featured.map((project, index) => (
                <CaseCard key={project.id} project={project} index={index} onOpen={setActiveCase} />
              ))}
            </div>
          ))}
        </div>

        <div className="projects__chips" data-reveal data-reveal-delay="120">
          {others.map((project) => (
            <button
              key={project.id}
              type="button"
              className="projects__chip"
              onClick={() => setActiveCase(project)}
            >
              {project.name}
            </button>
          ))}

          {webProjects.map((project) => {
            const inner = (
              <a
                className="projects__chip projects__chip--web"
                href={project.url || project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.name} (opens in new tab)`}
              >
                {project.name} <ExternalIcon />
              </a>
            );

            return project.githubUrl && project.githubUrl.includes('zaibiiiiiii/') ? (
              <LinkPreview
                key={project.name}
                repo={project.githubUrl.replace('https://github.com/', '')}
                href={project.url}
              >
                {inner}
              </LinkPreview>
            ) : (
              <span key={project.name} className="projects__chip-wrap">
                {inner}
              </span>
            );
          })}
        </div>
      </div>

      <CaseModal project={activeCase} onClose={() => setActiveCase(null)} />
    </section>
  );
};

export default Projects;
