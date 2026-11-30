import { useEffect, useState } from 'react';
import { hasContradiction } from '../logic/format.js';
import Portrait from './Portrait.jsx';

export default function Interrogation({ file, state, onAsk }) {
  const [suspectId, setSuspectId] = useState(file.suspects[0].id);
  useEffect(() => {
    setSuspectId(file.suspects[0].id);
  }, [file]);
  const person = file.suspects.find((item) => item.id === suspectId);
  const asked = state.asked[suspectId] ?? [];
  const discovered = new Set(state.discovered.map((item) => item.id));
  const transcript = asked
    .map((id) => person.questions.find((question) => question.id === id))
    .filter(Boolean);

  return (
    <section className="panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">Sala de entrevistas</p>
          <h2 className="panel-title">Interrogatorio</h2>
        </div>
      </header>
      <div className="interview">
        <div className="interview-list">
          {file.suspects.map((item) => {
            const count = (state.asked[item.id] ?? []).length;
            return (
              <button
                key={item.id}
                type="button"
                className={`interview-pick ${item.id === suspectId ? 'is-active' : ''}`}
                onClick={() => setSuspectId(item.id)}
              >
                <Portrait id={item.id} label="" />
                <span>
                  <strong>{item.name}</strong>
                  <em>
                    {count}/{item.questions.length}
                    {hasContradiction(item, state.asked[item.id] ?? []) ? ' · contradicción' : ''}
                  </em>
                </span>
              </button>
            );
          })}
        </div>
        <div className="interview-main">
          <div className="interview-head">
            <Portrait id={person.id} label={`Retrato de ${person.name}`} />
            <div>
              <h3>{person.name}</h3>
              <p>
                {person.role}. {person.relation}.
              </p>
            </div>
          </div>
          <div className="transcript">
            {transcript.length === 0 ? (
              <p className="empty-note">Todavía no has hecho ninguna pregunta. Elige una para empezar.</p>
            ) : (
              transcript.map((question) => {
                const clash =
                  question.contradicts && asked.includes(question.contradicts);
                return (
                  <article key={question.id} className={`bubble ${question.tone ?? 'steady'} ${clash ? 'is-clash' : ''}`}>
                    <p className="bubble-q">{question.prompt}</p>
                    <p>{question.answer}</p>
                    {clash ? <p className="clash-tag">Esta respuesta contradice algo que ya dijo.</p> : null}
                  </article>
                );
              })
            )}
          </div>
          <div className="question-list">
            {person.questions.map((question) => {
              const done = asked.includes(question.id);
              const needed = question.requires ? file.getEvidence(question.requires) : null;
              const locked = Boolean(needed) && !discovered.has(question.requires);
              return (
                <button
                  key={question.id}
                  type="button"
                  className="q-btn"
                  disabled={done || locked}
                  onClick={() => onAsk(person.id, question.id)}
                >
                  {done ? 'Respondida · ' : ''}
                  {locked ? `Pregunta pendiente` : question.prompt}
                  {locked ? <small>Se abre con la pista «{needed.name}»</small> : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
