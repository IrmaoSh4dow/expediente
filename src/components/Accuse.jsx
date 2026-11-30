import { useState } from 'react';
import Modal from './Modal.jsx';
import Portrait from './Portrait.jsx';

export default function Accuse({ file, state, canAccuse, onLocked, onAccuse }) {
  const [suspectId, setSuspectId] = useState(null);
  const [evidenceIds, setEvidenceIds] = useState([]);
  const [motiveId, setMotiveId] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const items = state.discovered
    .map((entry) => file.getEvidence(entry.id))
    .filter(Boolean);
  const ready = Boolean(suspectId && motiveId && evidenceIds.length);

  const toggleEvidence = (id) => {
    setEvidenceIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  if (!canAccuse) {
    return (
      <section className="panel accuse-locked">
        <p className="letter-kicker">Aún no</p>
        <h2 className="panel-title">Acusar a un sospechoso</h2>
        <p>
          El expediente se abre cuando hayas examinado todos los puntos de la escena. Hasta entonces,
          la acusación quedaría en el aire.
        </p>
        <button className="btn-gold dark" type="button" onClick={onLocked}>
          Volver a la escena
        </button>
      </section>
    );
  }

  const suspect = file.getSuspect(suspectId);
  const motive = file.getMotive(motiveId);

  return (
    <section className="panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">Cerrar el expediente</p>
          <h2 className="panel-title">Acusar a un sospechoso</h2>
        </div>
      </header>
      <p className="panel-help accuse-help">
        Elige a la persona, después solo las pruebas que sostienen la acusación. Una coartada
        explica dónde estaba alguien: no demuestra la culpa de otro.
      </p>

      <h3 className="step-title">1 · La persona</h3>
      <div className="pick-grid">
        {file.suspects.map((person) => (
          <button
            key={person.id}
            type="button"
            className={`pick ${suspectId === person.id ? 'is-selected' : ''}`}
            onClick={() => setSuspectId(person.id)}
          >
            <Portrait id={person.id} label={person.name} />
            <strong>{person.name}</strong>
            <span>{person.role}</span>
          </button>
        ))}
      </div>

      <h3 className="step-title">2 · Las pruebas</h3>
      <div className="check-grid">
        {items.map((evidence) => (
          <label key={evidence.id} className={evidenceIds.includes(evidence.id) ? 'is-on' : ''}>
            <input
              type="checkbox"
              checked={evidenceIds.includes(evidence.id)}
              onChange={() => toggleEvidence(evidence.id)}
            />
            <span>
              <strong>{evidence.name}</strong>
              <em>{evidence.importance}</em>
            </span>
          </label>
        ))}
      </div>

      <h3 className="step-title">3 · El motivo</h3>
      <div className="motive-list">
        {file.motives.map((item) => (
          <label key={item.id} className={motiveId === item.id ? 'is-on' : ''}>
            <input
              type="radio"
              name="motive"
              checked={motiveId === item.id}
              onChange={() => setMotiveId(item.id)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      <div className="accuse-bar">
        <button className="btn-gold dark" type="button" disabled={!ready} onClick={() => setConfirming(true)}>
          Revisar la acusación
        </button>
      </div>

      <Modal
        open={confirming}
        kicker="Antes de sellar"
        title={suspect ? `Contra ${suspect.name}` : 'Acusación'}
        onClose={() => setConfirming(false)}
      >
        <div className="confirm-copy">
          <p>
            Vas a cerrar el expediente
            {suspect ? ` contra ${suspect.name}` : ''}. El motivo que sostienes:{' '}
            {motive ? motive.label.toLowerCase() : '—'}.
          </p>
          <ul>
            {evidenceIds.map((id) => (
              <li key={id}>{file.getEvidence(id)?.name}</li>
            ))}
          </ul>
          <p>Esta decisión quedará registrada. Puedes volver atrás si algo no te convence.</p>
          <div className="confirm-actions">
            <button className="btn-ghost light" type="button" onClick={() => setConfirming(false)}>
              Seguir pensando
            </button>
            <button
              className="btn-gold dark"
              type="button"
              onClick={() => onAccuse({ suspectId, evidenceIds, motiveId })}
            >
              Confirmar acusación
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
