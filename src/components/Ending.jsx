import { Award } from 'lucide-react';
import { dedication } from '../data/case/index.js';
import { NightSky } from './Cover.jsx';
import Portrait from './Portrait.jsx';

export default function Ending({ file, state, onRetry, onArchive, onReplay }) {
  const { result, accusation } = state;
  if (!result) return null;
  const culprit = file.getSuspect(file.solution.culpritId);
  const accused = file.getSuspect(accusation?.suspectId);
  const motive = file.getMotive(file.solution.motiveId);
  const { resolution } = file;
  const lead = result.perfect ? resolution.successLead : result.solved ? resolution.partialLead : resolution.failLead;

  return (
    <NightSky romantic>
      <div className="finale">
        <section className="verdict">
          {result.solved ? (
            <div className="heart-rain" aria-hidden="true">
              {Array.from({ length: 10 }, (_, index) => (
                <span key={index} style={{ left: `${8 + index * 9}%`, animationDelay: `${index * 0.25}s` }} />
              ))}
            </div>
          ) : null}
          <p className="letter-kicker">{result.solved ? 'Caso resuelto' : 'La verdad del expediente'}</p>
          <h1>{result.solved ? result.rank : resolution.title}</h1>
          <p className="finale-lead">{lead}</p>
          <div className="culprit-row">
            <Portrait id={culprit.id} label={culprit.name} />
            <div>
              <p className="letter-kicker">Responsable</p>
              <h2>{culprit.name}</h2>
              <p>{motive.label}.</p>
              {!result.suspectOk && accused ? (
                <p className="miss">Tu acusación señaló a {accused.name}.</p>
              ) : null}
            </div>
          </div>
          {result.rank ? (
            <p className="rank-line">
              <Award size={18} /> Título concedido · {result.rank}
            </p>
          ) : null}
          <dl className="score-grid">
            <div>
              <dt>Puntuación</dt>
              <dd>{result.score}</dd>
            </div>
            <div>
              <dt>Responsable</dt>
              <dd>{result.suspectOk ? '40' : '0'}</dd>
            </div>
            <div>
              <dt>Pruebas</dt>
              <dd>
                {result.evidencePoints}
                <small>
                  {result.hit}/{result.keyTotal}
                </small>
              </dd>
            </div>
            <div>
              <dt>Motivo</dt>
              <dd>{result.motiveOk ? '15' : '0'}</dd>
            </div>
            <div>
              <dt>Pistas</dt>
              <dd>
                {result.discoveryPoints}
                <small>
                  {result.discovered}/{result.evidenceCount}
                </small>
              </dd>
            </div>
            <div>
              <dt>Conexiones</dt>
              <dd>{result.linkPoints}</dd>
            </div>
            <div>
              <dt>Intuiciones</dt>
              <dd>{result.hintsUsed ? `−${result.hintPenalty}` : '0'}</dd>
            </div>
          </dl>
          {(result.missing.length > 0 || result.bad.length > 0) && (
            <div className="debrief">
              {result.missing.length > 0 ? (
                <p>
                  Pruebas decisivas que no entraron en la acusación:{' '}
                  {result.missing.map((id) => file.getEvidence(id)?.name).join(', ')}.
                </p>
              ) : null}
              {result.bad.length > 0 ? (
                <p>
                  Incluiste piezas que explican a otra persona, no al responsable:{' '}
                  {result.bad.map((id) => file.getEvidence(id)?.name).join(', ')}.
                </p>
              ) : null}
            </div>
          )}
          <div className="resolution">
            {resolution.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="farewell">
          <article className="letter farewell-letter">
            <p className="letter-kicker">Después del caso</p>
            {dedication.farewell.map((paragraph) => (
              <p className="letter-body" key={paragraph.slice(0, 18)}>
                {paragraph}
              </p>
            ))}
            <p className="letter-sign closing">{dedication.closing}</p>
            <p className="letter-sign">— {dedication.sign}</p>
          </article>
          <div className="finale-actions">
            {!result.solved || !result.perfect ? (
              <button className="btn-gold" type="button" onClick={onRetry}>
                {result.solved ? 'Intentar una acusación mejor' : 'Volver a intentar la acusación'}
              </button>
            ) : null}
            <button className="btn-ghost" type="button" onClick={onArchive}>
              Volver al archivo
            </button>
            <button className="btn-ghost" type="button" onClick={onReplay}>
              Volver a investigar este caso
            </button>
          </div>
        </section>
      </div>
    </NightSky>
  );
}
