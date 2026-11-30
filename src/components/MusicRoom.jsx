export default function MusicRoom() {
  return (
    <svg className="room" viewBox="0 0 1000 640" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3548" />
          <stop offset="1" stopColor="#151c28" />
        </linearGradient>
        <radialGradient id="moon" cx="40%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset="1" stopColor="#d5deee" />
        </radialGradient>
      </defs>

      <rect width="1000" height="640" fill="url(#wall)" />
      <rect y="470" width="1000" height="170" fill="#10161f" />
      <path d="M0 470h1000l-40 170H40z" fill="#0c121b" opacity="0.55" />

      <rect x="300" y="48" width="250" height="210" rx="4" fill="#10192a" stroke="#d4b483" strokeWidth="8" />
      <circle cx="425" cy="132" r="34" fill="url(#moon)" />
      <path d="M308 190c36-24 70 8 120-16 42-20 78 10 114 2v60H308z" fill="#1c2b44" opacity="0.75" />
      <rect x="276" y="40" width="22" height="230" fill="#6e3a48" />
      <rect x="552" y="40" width="22" height="230" fill="#6e3a48" />

      <rect x="48" y="250" width="200" height="12" rx="2" fill="#d4b483" />
      <rect x="64" y="186" width="62" height="64" fill="#1b2433" stroke="#f3e6d0" strokeWidth="3" />
      <rect x="146" y="168" width="78" height="82" fill="#243044" stroke="#f3e6d0" strokeWidth="3" />
      <circle cx="185" cy="206" r="14" fill="#c9b7a0" />
      <rect x="168" y="224" width="34" height="8" fill="#8d6b58" />

      <g transform="translate(70 360)">
        <ellipse cx="150" cy="150" rx="150" ry="22" fill="rgba(0,0,0,0.28)" />
        <path d="M36 78c8-52 48-70 92-58 28 8 48 4 70-8 18 28 8 62-8 84-28 16-110 24-154-18z" fill="#6e3a48" />
        <path d="M48 88c40-18 86-8 120 8" fill="none" stroke="#e7b4c3" strokeWidth="4" />
        <rect x="118" y="118" width="46" height="10" rx="4" fill="#f3e6d0" opacity="0.85" />
      </g>

      <g transform="translate(470 250)">
        <path d="M30 150h300l-24 16H54z" fill="#0c1118" stroke="#d4b483" strokeWidth="3" />
        <path d="M48 92h250c10 0 22 16 18 36H60c-8-18-8-36-12-36z" fill="#161d2a" stroke="#d4b483" strokeWidth="3" />
        <path d="M70 92c20-46 80-70 150-58 18 4 28 8 36 14" fill="none" stroke="#d4b483" strokeWidth="3" />
        <rect x="168" y="36" width="7" height="62" fill="#d4b483" />
        <rect x="132" y="18" width="92" height="58" rx="3" fill="#f7f1e7" />
        <path d="M146 34h64M146 46h52M146 58h60" stroke="#2a241c" strokeWidth="2" />
        <rect x="86" y="166" width="8" height="54" fill="#d4b483" />
        <rect x="250" y="166" width="8" height="54" fill="#d4b483" />
      </g>

      <g transform="translate(820 390)">
        <ellipse cx="60" cy="78" rx="54" ry="10" fill="rgba(0,0,0,0.35)" />
        <rect x="56" y="36" width="8" height="46" fill="#d4b483" />
        <ellipse cx="60" cy="34" rx="48" ry="16" fill="#1b2433" stroke="#d4b483" strokeWidth="3" />
        <circle cx="60" cy="18" r="18" fill="#101722" stroke="#f0d7a8" strokeWidth="3" />
        <path d="M60 18V8M60 18l8 6" stroke="#f0d7a8" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}
