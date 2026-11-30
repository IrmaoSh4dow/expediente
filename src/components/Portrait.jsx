import { useState } from 'react';

// Cada personaje busca public/cast/<id>.webp y, si no está, <id>.jpg.
// Victor también acepta viktor.webp.

const PEOPLE = {
  jack: {
    bg: ['#1c3048', '#101820'],
    jacket: '#16324f',
    shirt: '#efe6da',
    skin: '#e4c4ae',
    hair: '#2a211c',
    hairKind: 'short',
    blush: '#c98978',
  },
  alanna: {
    bg: ['#3a2a30', '#1c1418'],
    jacket: '#e7d3bf',
    shirt: '#f6efe6',
    skin: '#f0d0c4',
    hair: '#1a120f',
    hairKind: 'bob',
    blush: '#d98986',
  },
  horacio: {
    bg: ['#1e2a33', '#12181e'],
    jacket: '#1d3550',
    shirt: '#efe6da',
    skin: '#e4c4ae',
    hair: '#3a342c',
    hairKind: 'short',
    blush: '#c98978',
    glasses: true,
  },
  victor: {
    bg: ['#2a3140', '#151920'],
    jacket: '#8d939c',
    shirt: '#f4f0e8',
    skin: '#ddc2ad',
    hair: '#d5d8e0',
    hairKind: 'silver',
    blush: '#c99284',
    tie: '#7d8f86',
  },
  pogo: {
    bg: ['#243044', '#141a26'],
    jacket: '#1c2838',
    shirt: '#eadccb',
    skin: '#e8cbb8',
    hair: '#2a211c',
    hairKind: 'wave',
    blush: '#d7a394',
  },
  toni: {
    bg: ['#332838', '#1a141c'],
    jacket: '#f3e6d4',
    shirt: '#fff8f1',
    skin: '#f2d5c8',
    hair: '#4a2e24',
    hairKind: 'bun',
    blush: '#e09a96',
  },
  gustabo: {
    bg: ['#3a2e22', '#1c1612'],
    jacket: '#f4f0e8',
    shirt: '#fff8f1',
    skin: '#e7cbb6',
    hair: '#3a2a22',
    hairKind: 'short',
    blush: '#d08978',
    tie: '#c47a3a',
  },
};

function Hair({ kind, color }) {
  if (kind === 'bob') {
    return (
      <>
        <path d="M48 82c2-34 16-48 32-48s30 14 32 48c-8-10-18-14-32-14s-24 4-32 14z" fill={color} />
        <path d="M50 78c1 22 2 36 8 46M110 78c-1 22-2 36-8 46" stroke={color} strokeWidth="9" fill="none" strokeLinecap="round" />
      </>
    );
  }
  if (kind === 'short') {
    return <path d="M52 74c0-24 12-40 28-40s28 16 28 40c0 8-4 14-6 18-8-10-16-14-22-14s-14 4-22 14c-2-4-6-10-6-18z" fill={color} />;
  }
  if (kind === 'bun') {
    return (
      <>
        <path d="M50 86c0-30 14-48 30-48s30 18 30 48c2 10-2 16-4 22-10-14-18-18-26-18s-16 4-26 18c-2-6-6-12-4-22z" fill={color} />
        <circle cx="112" cy="62" r="16" fill={color} />
        <path d="M96 96c8 10 6 20 4 28" stroke={color} strokeWidth="3" fill="none" />
      </>
    );
  }
  if (kind === 'silver') {
    return <path d="M54 78c2-22 14-36 26-36 8 0 14 4 18 10 6-8 14-12 22-10 10 2 16 16 16 34 0 8-4 16-8 20-8-12-16-16-24-16s-16 4-24 16c-4-4-8-12-8-18z" fill={color} />;
  }
  return (
    <>
      <path d="M46 84c4-36 18-50 34-50s32 16 36 50c-10-12-22-16-36-16s-26 4-34 16z" fill={color} />
      <path d="M44 78c8 10 6 28 12 40" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round" />
    </>
  );
}

function Illustrated({ id, className, label }) {
  const person = PEOPLE[id] ?? PEOPLE.jack;
  const title = label || id;
  const gid = `portrait-${id}`;
  return (
    <svg className={`portrait ${className}`} viewBox="0 0 160 200" role="img" aria-label={title}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={person.bg[0]} />
          <stop offset="1" stopColor={person.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="160" height="200" rx="18" fill={`url(#${gid})`} />
      <path d="M18 200c10-46 32-70 62-70s52 24 62 70" fill={person.jacket} />
      <path d="M68 132h24l8 68H60z" fill={person.shirt} />
      {person.tie ? <path d="M78 136l2 34 8-34z" fill={person.tie} /> : null}
      <rect x="74" y="108" width="12" height="22" rx="6" fill={person.skin} />
      <ellipse cx="80" cy="86" rx="28" ry="34" fill={person.skin} />
      <Hair kind={person.hairKind} color={person.hair} />
      <ellipse cx="69" cy="88" rx="3.2" ry="3.6" fill="#2c2420" />
      <ellipse cx="91" cy="88" rx="3.2" ry="3.6" fill="#2c2420" />
      <path d="M74 104c4 4 8 4 12 0" stroke={person.blush} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {person.glasses ? (
        <g fill="none" stroke="#d9c7a4" strokeWidth="1.6">
          <rect x="58" y="80" width="16" height="12" rx="3" />
          <rect x="86" y="80" width="16" height="12" rx="3" />
          <path d="M74 86h12" />
        </g>
      ) : null}
      {id === 'alanna' ? (
        <>
          <circle cx="50" cy="98" r="2.4" fill="#d4b483" />
          <circle cx="110" cy="98" r="2.4" fill="#d4b483" />
        </>
      ) : null}
      {id === 'pogo' ? <rect x="108" y="154" width="10" height="16" rx="1" fill="#d4b483" /> : null}
      {id === 'jack' ? <circle cx="112" cy="150" r="4" fill="#d4b483" /> : null}
      <rect x="12" y="12" width="136" height="176" rx="14" fill="none" stroke="rgba(240,215,168,0.35)" />
    </svg>
  );
}

const NAMES = {
  victor: ['victor', 'viktor'],
};

function photoSources(id) {
  const names = NAMES[id] ?? [id];
  return names.flatMap((name) => [`/cast/${name}.webp`, `/cast/${name}.jpg`]);
}

export default function Portrait({ id, className = '', label }) {
  const sources = photoSources(id);
  const [cursor, setCursor] = useState({ id, step: 0 });
  const [loadedSrc, setLoadedSrc] = useState(null);
  const step = cursor.id === id ? cursor.step : 0;
  const title = label || id;
  const src = sources[step];

  if (!src) return <Illustrated id={id} className={className} label={title} />;

  return (
    <img
      className={`portrait ${className}`}
      src={src}
      alt={title}
      style={loadedSrc === src ? undefined : { visibility: 'hidden' }}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setCursor((current) => {
        const currentStep = current.id === id ? current.step : 0;
        return { id, step: currentStep + 1 };
      })}
    />
  );
}
