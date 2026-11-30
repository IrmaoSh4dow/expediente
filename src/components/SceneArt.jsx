import MusicRoom from './MusicRoom.jsx';

function StudyRoom() {
  return (
    <svg className="room" viewBox="0 0 1000 640" aria-hidden="true">
      <rect width="1000" height="640" fill="#1a2230" />
      <rect y="470" width="1000" height="170" fill="#10161f" />
      <rect x="70" y="70" width="520" height="280" fill="#243044" stroke="#d4b483" strokeWidth="8" />
      <rect x="110" y="110" width="180" height="200" fill="#152033" />
      <rect x="320" y="110" width="220" height="200" fill="#152033" />
      <rect x="140" y="360" width="430" height="18" fill="#6b4e3d" />
      <rect x="180" y="378" width="16" height="90" fill="#3a2a22" />
      <rect x="510" y="378" width="16" height="90" fill="#3a2a22" />
      <rect x="640" y="160" width="250" height="310" fill="#2a241c" stroke="#c47a3a" strokeWidth="4" />
      <rect x="670" y="200" width="190" height="16" fill="#d4b483" opacity="0.7" />
      <rect x="670" y="236" width="160" height="10" fill="#8d6b58" />
      <rect x="670" y="262" width="180" height="10" fill="#8d6b58" />
      <rect x="670" y="288" width="120" height="10" fill="#8d6b58" />
      <rect x="90" y="430" width="280" height="70" fill="#3d342c" />
      <circle cx="820" cy="120" r="28" fill="#f4efe6" opacity="0.85" />
    </svg>
  );
}

function TerraceRoom() {
  return (
    <svg className="room" viewBox="0 0 1000 640" aria-hidden="true">
      <rect width="1000" height="640" fill="#152033" />
      <rect y="430" width="1000" height="210" fill="#101820" />
      <path d="M0 430h1000l-80 210H80z" fill="#0c141c" />
      <circle cx="180" cy="140" r="46" fill="#f6f1e6" opacity="0.9" />
      <rect x="520" y="180" width="360" height="220" fill="#1c3a34" stroke="#7d8f86" strokeWidth="6" />
      <path d="M520 180h360l-40 70H560z" fill="#244840" />
      <rect x="80" y="250" width="220" height="14" fill="#d4b483" />
      <rect x="120" y="264" width="14" height="150" fill="#6b4e3d" />
      <rect x="250" y="264" width="14" height="150" fill="#6b4e3d" />
      <rect x="300" y="340" width="160" height="90" rx="8" fill="#2a241c" stroke="#c47a3a" strokeWidth="4" />
      <rect x="640" y="470" width="180" height="16" fill="#3a4a44" />
    </svg>
  );
}

export default function SceneArt({ kind }) {
  if (kind === 'study') return <StudyRoom />;
  if (kind === 'terrace') return <TerraceRoom />;
  return <MusicRoom />;
}
