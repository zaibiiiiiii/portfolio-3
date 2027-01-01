import TechBadge from '../TechBadge/TechBadge';
import Ticker from './Ticker';
import { skillGroups } from '../../utils/data';
import './Skills.css';

const slug = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const Skills = () => (
  <section id="skills" className="skills">
    <div className="skills__inner">
      <div className="skills__header" data-reveal>
        <p className="section-label">
          <span className="section-label__index" aria-hidden="true">03</span>
          Skills
        </p>
        <h2 className="section-title">The stack behind the work</h2>
        <p className="section-subtitle">
          I keep the tooling story simple: strong cross-platform foundations, reliable integrations,
          and the mobile systems that matter when the product is used in the field.
        </p>
      </div>

      <div className="skills__groups">
        {skillGroups.map((group, index) => (
          <article
            key={group.title}
            className={`skill-group skill-group--${slug(group.title)}`}
            data-reveal
            data-reveal-delay={index * 50}
          >
            <h3 className="skill-group__title">{group.title}</h3>
            <p className="skill-group__description">{group.description}</p>

            <div className="skill-group__items">
              {group.skills.map((skill) => (
                <TechBadge key={skill} label={skill} variant="skill" />
              ))}
            </div>
          </article>
        ))}
      </div>

      <Ticker />
    </div>
  </section>
);

export default Skills;
