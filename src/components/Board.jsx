import { hasContradiction } from '../logic/format.js';
import Portrait from './Portrait.jsx';

export default function Board({ file, state, onNotes }) {
  const evidences = state.discovered
    .map((entry) => file.getEvidence(entry.id))
    .filter(Boolean);
  const threads = state.links
    .map((id) => file.connections.find((link) => link.id === id))
    .filter(Boolean);
  const knownTimeline = file.timeline.filter(
    (event) => !event.requires || state.discovered.some((item) => item.id === event.requires),
  );

  return (
    <section className="panel board-panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">La pared de la investigación</p>
          <h2 className="panel-title">Tablero</h2>
        </div>
      </header>
      <div className="board">
        <div>
          <h3>Invitados</h3>
          <div className="pin-grid">
            {file.suspects.map((person) => {
              const asked = state.asked[person.id] ?? [];
              return (
                <article key={person.id} className="pin">
                  <Portrait id={person.id} label={person.name} />
                  <strong>{person.name}</strong>
                  <span>
                    {asked.length ? 'Interrogado' : 'Sin entrevista'}
                    {hasContradiction(person, asked) ? ' · contradicción' : ''}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
        <div>
          <h3>Pruebas y documentos</h3>
          {evidences.length === 0 ? (
            <p className="empty-note">Las pruebas que recojas aparecerán clavadas aquí.</p>
          ) : (
            <div className="pin-grid notes-grid">
              {evidences.map((evidence) => (
                <article key={evidence.id} className={`pin paper-pin importance-${evidence.importance.toLowerCase()}`}>
                  <strong>{evidence.name}</strong>
                  <span>{evidence.importance}</span>
                </article>
              ))}
            </div>
          )}
          <h3>Hilos</h3>
          {threads.length === 0 ? (
            <p className="empty-note">Cuando el laboratorio una dos piezas, el hilo quedará tendido aquí.</p>
          ) : (
            <ul className="thread-list">
              {threads.map((link) => (
                <li key={link.id}>
                  <span className="thread-ends">
                    <em>{file.getEvidence(link.a)?.name}</em>
                    <i />
                    <em>{file.getEvidence(link.b)?.name}</em>
                  </span>
                  <strong>{link.title}</strong>
                  <p>{link.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="board-bottom">
        <section>
          <h3>Cronología</h3>
          <ol className="timeline">
            {file.timeline.map((event) => {
              const known = knownTimeline.some((item) => item.id === event.id);
              return (
                <li key={event.id} className={known ? 'is-known' : ''}>
                  <time>{known ? event.time : '—'}</time>
                  <p>{known ? event.text : 'Hora todavía en sombra.'}</p>
                </li>
              );
            })}
          </ol>
        </section>
        <section>
          <h3>Notas de Valentina</h3>
          <textarea
            className="notes"
            value={state.notes}
            onChange={(event) => onNotes(event.target.value)}
            placeholder="Escribe aquí lo que no quieres olvidar..."
            rows={10}
          />
        </section>
      </div>
    </section>
  );
}
