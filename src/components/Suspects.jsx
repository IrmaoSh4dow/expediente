import { useState } from 'react';
import { hasContradiction } from '../logic/format.js';
import Modal from './Modal.jsx';
import Portrait from './Portrait.jsx';

export default function Suspects({ file, state }) {
  const [activeId, setActiveId] = useState(null);
  const active = file.suspects.find((person) => person.id === activeId) ?? null;
  const asked = active ? state.asked[active.id] ?? [] : [];

  return (
    <section className="panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">Quienes pudieron entrar</p>
          <h2 className="panel-title">Sospechosos</h2>
        </div>
      </header>
      <div className="people-grid">
        {file.suspects.map((person) => {
          const count = (state.asked[person.id] ?? []).length;
          const contradiction = hasContradiction(person, state.asked[person.id] ?? []);
          return (
            <button key={person.id} className="person-card" type="button" onClick={() => setActiveId(person.id)}>
              <Portrait id={person.id} label={`Retrato de ${person.name}`} />
              <div>
                <h3>{person.name}</h3>
                <p>{person.role} · {person.age} años</p>
                <p className="person-status">
                  {count ? `Interrogado · ${count}/${person.questions.length}` : 'Sin interrogar'}
                  {contradiction ? ' · Contradicción' : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>
      <Modal open={Boolean(active)} kicker="Ficha" title={active?.name} onClose={() => setActiveId(null)} wide>
        {active ? (
          <div className="dossier-person">
            <Portrait id={active.id} label={`Retrato de ${active.name}`} />
            <dl className="fact-list">
              <div>
                <dt>Edad</dt>
                <dd>{active.age}</dd>
              </div>
              <div>
                <dt>Ocupación</dt>
                <dd>{active.role}</dd>
              </div>
              <div>
                <dt>Relación</dt>
                <dd>{active.relation}</dd>
              </div>
              <div>
                <dt>Cómo llegó vestido</dt>
                <dd>{active.wardrobe}</dd>
              </div>
              <div>
                <dt>Personalidad</dt>
                <dd>{active.personality}</dd>
              </div>
              <div>
                <dt>Posible motivo</dt>
                <dd>{active.motive}</dd>
              </div>
              <div>
                <dt>Coartada declarada</dt>
                <dd>{active.alibi}</dd>
              </div>
              <div>
                <dt>Interrogatorio</dt>
                <dd>
                  {asked.length} de {active.questions.length} preguntas
                  {hasContradiction(active, asked) ? ' · hay una contradicción en sus respuestas' : ''}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
