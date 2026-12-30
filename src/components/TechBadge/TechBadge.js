import './TechBadge.css';
import { brandIcons } from './brandIcons';

const aliasMap = {
  flutter: 'flutter',
  'react native': 'react',
  react: 'react',
  javascript: 'javascript',
  firebase: 'firebase',
  'firebase cloud messaging': 'firebase-cloud',
  gps: 'gps',
  'gps tracking': 'gps',
  'gps and geofencing': 'gps',
  geofencing: 'gps',
  nfc: 'nfc',
  'nfc integration': 'nfc',
  sqlite: 'sqlite',
  'offline sync': 'sync',
  'push notifications': 'notifications',
  'biometric verification': 'identity',
  'face recognition': 'identity',
  'rest api': 'rest',
  'restful apis': 'rest',
  'restful api': 'rest',
  'socket.io': 'socketdotio',
  'erp integration': 'erp',
  erp: 'erp',
  'pdf reporting': 'document',
  'invoice management': 'document',
  'html and css': 'web',
  wordpress: 'wordpress',
  'manual sqa': 'qa',
  'qa collaboration': 'qa',
  crm: 'crm',
  'human-in-the-loop reviews': 'team',
  'evaluation loops': 'sync',
  python: 'python',
  docker: 'docker',
  'docker sandboxes': 'docker',
  mysql: 'mysql',
  redis: 'redis',
  git: 'git',
  github: 'github',
  'github actions': 'githubactions',
  'ci and cd pipelines': 'pipeline',
  'browser automation': 'qa',
  'automated qa': 'qa',
  dashboard: 'dashboard',
  logistics: 'logistics',
  'supply chain': 'logistics',
  'mobile development': 'mobile',
  'mobile ui': 'mobile',
  'consumer app': 'mobile',
  'team collaboration': 'team',
  security: 'shield',
  'mobile systems': 'mobile',
};

// Icon shapes per category. Colors are deliberately neutral: icons take
// their text role's color, and only real brand marks keep brand colors.
const iconShapes = {
  'firebase-cloud': 'cloud',
  gps: 'gps',
  nfc: 'nfc',
  sync: 'sync',
  notifications: 'bell',
  identity: 'identity',
  rest: 'rest',
  erp: 'erp',
  document: 'document',
  web: 'web',
  pipeline: 'pipeline',
  qa: 'qa',
  crm: 'crm',
  dashboard: 'dashboard',
  logistics: 'logistics',
  mobile: 'mobile',
  team: 'team',
  shield: 'shield',
};

const normalizeLabel = (label) => label.toLowerCase().replace(/[&|/]+/g, ' and ').replace(/\s+/g, ' ').trim();

const getAbbreviation = (label) => {
  const parts = label
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2);

  if (parts.length === 0) {
    return 'TK';
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return parts.map((part) => part[0].toUpperCase()).join('');
};

const IconFrame = ({ children, viewBox = '0 0 24 24', fill = 'none', stroke = 'currentColor', strokeWidth = '1.8' }) => (
  <svg viewBox={viewBox} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const iconLibrary = {
  pipeline: (
    <IconFrame viewBox="0 0 24 24">
      <circle cx="4.5" cy="12" r="2" />
      <path d="M6.5 12H10" />
      <rect x="10" y="8.5" width="6" height="7" rx="1.5" />
      <path d="M16 12h2" />
      <rect x="18" y="8.5" width="4" height="7" rx="1.2" />
    </IconFrame>
  ),
  cloud: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M8.5 18.5h8.2a4.3 4.3 0 0 0 .5-8.6 5.8 5.8 0 0 0-11.1 1.7A3.7 3.7 0 0 0 8.5 18.5Z" />
      <path d="m11 10.8 2-2 2 2" />
      <path d="M13 9v6" />
    </IconFrame>
  ),
  gps: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M12 21s6-5.6 6-10a6 6 0 1 0-12 0c0 4.4 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </IconFrame>
  ),
  nfc: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M8.5 8.2c2 0 3.6 1.7 3.6 3.8s-1.6 3.8-3.6 3.8" />
      <path d="M5.5 5.4c3.6 0 6.6 3 6.6 6.6s-3 6.6-6.6 6.6" />
      <path d="M15.5 8.2c2 0 3.6 1.7 3.6 3.8s-1.6 3.8-3.6 3.8" />
      <path d="M14 5.5h1.2" />
    </IconFrame>
  ),
  sync: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M20 6v5h-5" />
      <path d="M4 18v-5h5" />
      <path d="M6.5 9.5A7 7 0 0 1 18 7.5L20 11" />
      <path d="M17.5 14.5A7 7 0 0 1 6 16.5L4 13" />
    </IconFrame>
  ),
  bell: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M6.5 16.5h11l-1.2-1.7a4.8 4.8 0 0 1-.8-2.8v-1a3.5 3.5 0 1 0-7 0v1c0 1-.3 2-.8 2.8l-1.2 1.7Z" />
      <path d="M10 18.5a2 2 0 0 0 4 0" />
    </IconFrame>
  ),
  identity: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M8 8.5c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <path d="M6.5 18.5c1.4-2 3.4-3 5.5-3s4.1 1 5.5 3" />
      <path d="M4.5 9V7M19.5 9V7M4.5 17v-2M19.5 17v-2" />
      <path d="M7 4.5H5M19 4.5h-2M7 19.5H5M19 19.5h-2" />
    </IconFrame>
  ),
  rest: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M6 8h9" />
      <path d="m12 4 4 4-4 4" />
      <path d="M18 16H9" />
      <path d="m12 12-4 4 4 4" />
    </IconFrame>
  ),
  erp: (
    <IconFrame viewBox="0 0 24 24">
      <rect x="3.5" y="4.5" width="6" height="5" rx="1.2" />
      <rect x="14.5" y="4.5" width="6" height="5" rx="1.2" />
      <rect x="9" y="14.5" width="6" height="5" rx="1.2" />
      <path d="M9.5 7h5M12 9.5v5" />
    </IconFrame>
  ),
  document: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M8 3.5h6l4 4v13H8a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
      <path d="M14 3.5v4h4" />
      <path d="M9.5 12h5M9.5 15.5h5M9.5 19h4" />
    </IconFrame>
  ),
  web: (
    <IconFrame viewBox="0 0 24 24">
      <path d="m9 8-4 4 4 4" />
      <path d="m15 8 4 4-4 4" />
      <path d="m13.5 5.5-3 13" />
    </IconFrame>
  ),
  qa: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M12 3.8 18.5 6v5.7c0 4-2.7 7-6.5 8.5-3.8-1.5-6.5-4.5-6.5-8.5V6L12 3.8Z" />
      <path d="m9.2 12 1.8 1.8 3.8-4.1" />
    </IconFrame>
  ),
  crm: (
    <IconFrame viewBox="0 0 24 24">
      <circle cx="8" cy="8.2" r="2.2" />
      <circle cx="16" cy="8.2" r="2.2" />
      <circle cx="12" cy="15.5" r="2.2" />
      <path d="M9.8 9.6 11 13.3M14.2 9.6 13 13.3M10.2 16.9H6.5M17.5 16.9h-3.7" />
    </IconFrame>
  ),
  dashboard: (
    <IconFrame viewBox="0 0 24 24">
      <rect x="4" y="4.5" width="7" height="6.5" rx="1.2" />
      <rect x="13" y="4.5" width="7" height="10.5" rx="1.2" />
      <rect x="4" y="13" width="7" height="6.5" rx="1.2" />
      <rect x="13" y="17" width="7" height="2.5" rx="1.2" />
    </IconFrame>
  ),
  logistics: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M4 7.5h9v7H4z" />
      <path d="M13 10h3.2l2.3 2.4V14H13z" />
      <circle cx="8" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
      <path d="M4 14h2.2M18.5 14h1.5" />
    </IconFrame>
  ),
  mobile: (
    <IconFrame viewBox="0 0 24 24">
      <rect x="7" y="3.5" width="10" height="17" rx="2.5" />
      <path d="M10 6.5h4M11.2 17.5h1.6" />
    </IconFrame>
  ),
  team: (
    <IconFrame viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="2.3" />
      <circle cx="15.5" cy="9" r="1.9" />
      <path d="M5.5 17c.7-2.2 2.3-3.5 4.5-3.5s3.8 1.3 4.5 3.5" />
      <path d="M14.5 16.5c.5-1.5 1.6-2.4 3.1-2.4 1 0 1.8.3 2.4.8" />
    </IconFrame>
  ),
  shield: (
    <IconFrame viewBox="0 0 24 24">
      <path d="M12 3.8 18.5 6v5.7c0 4-2.7 7-6.5 8.5-3.8-1.5-6.5-4.5-6.5-8.5V6L12 3.8Z" />
      <path d="M9.3 12.2 11 14l3.7-4" />
    </IconFrame>
  ),
};

const FallbackIcon = ({ text }) => (
  <span className="tech-badge__monogram" aria-hidden="true">
    {text}
  </span>
);

const hexToRgba = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

const TechBadge = ({ label, variant = 'tag' }) => {
  const normalizedLabel = normalizeLabel(label);
  const iconKey = aliasMap[normalizedLabel];
  const brand = brandIcons[iconKey];
  const shape = iconShapes[iconKey];
  const icon = shape ? iconLibrary[shape] : null;
  const abbreviation = getAbbreviation(label);

  return (
    <span
      className={`tech-badge tech-badge--${variant}`}
      aria-label={`${label} skill`}
      style={
        brand
          ? {
              '--tech-ink': brand.hex,
              '--tech-surface': hexToRgba(brand.hex, 0.12),
              '--tech-border': hexToRgba(brand.hex, 0.24),
            }
          : {
              '--tech-ink': 'var(--text-secondary)',
              '--tech-surface': 'var(--surface)',
              '--tech-border': 'var(--hairline)',
            }
      }
    >
      <span className="tech-badge__icon">
        {brand ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d={brand.d} />
          </svg>
        ) : (
          icon || <FallbackIcon text={abbreviation} />
        )}
      </span>
      <span className="tech-badge__label">{label}</span>
    </span>
  );
};

export default TechBadge;
