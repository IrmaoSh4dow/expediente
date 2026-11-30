import { Heart } from 'lucide-react';
import { dedication } from '../data/case/index.js';

const STARS = Array.from({ length: 48 }, (_, index) => ({
  left: (index * 47) % 100,
  top: (index * 29) % 100,
  delay: (index % 9) * 0.4,
  size: index % 5 === 0 ? 3 : 1.6,
  heart: index % 13 === 0,
}));

export function NightSky({ children, romantic = false }) {
  return (
    <div className={`sky ${romantic ? 'is-romantic' : ''}`}>
      <div className="sky-glow" aria-hidden="true" />
      <div className="sky-vignette" aria-hidden="true" />
      <div className="sky-grain" aria-hidden="true" />
      {STARS.map((star, index) =>
        star.heart && romantic ? (
          <Heart
            key={index}
            className="sky-heart"
            style={{ left: `${star.left}%`, top: `${star.top}%`, animationDelay: `${star.delay}s` }}
            size={12}
            aria-hidden="true"
          />
        ) : (
          <span
            key={index}
            className="sky-star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
          />
        ),
      )}
      <div className="sky-frame" aria-hidden="true" />
      {children}
    </div>
  );
}

export default function Cover({ onStart }) {
  return (
    <NightSky romantic>
      <main className="cover">
        <div className="envelope">
          <div className="envelope-flap" aria-hidden="true" />
          <article className="letter">
            <div className="seal" aria-hidden="true">
              <Heart size={16} />
            </div>
            <p className="letter-kicker">{dedication.kicker}</p>
            <h1 className="letter-title">{dedication.title}</h1>
            <p className="letter-tagline">{dedication.tagline}</p>
            <div className="letter-rule" />
            <p className="letter-body">{dedication.body}</p>
            <p className="letter-sign">{dedication.signature}</p>
          </article>
        </div>
        <button className="btn-gold" type="button" onClick={onStart}>
          Comenzar investigación
        </button>
      </main>
    </NightSky>
  );
}
