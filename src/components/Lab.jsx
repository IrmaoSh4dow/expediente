import { useState } from 'react';
import { Link2 } from 'lucide-react';
import { formatWhen } from '../logic/format.js';
import { EvidenceBody, EvidenceIcon } from './EvidenceView.jsx';
import Modal from './Modal.jsx';

export default function Lab({ file, state, onConnect }) {
  const [picked, setPicked] = useState([]);
  const [reading, setReading] = useState(null);
  const items = state.discovered
    .map((entry) => ({ ...entry, evidence: file.getEvidence(entry.id) }))
    .filter((entry) => entry.evidence);

  const toggle = (id) => {
    setPicked((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length === 2) return [current[1], id];
      return [...current, id];
    });
  };

  const search = () => {
    if (picked.length !== 2) return;
    onConnect(picked[0], picked[1]);
    setPicked([]);
  };

  const already =
    picked.length === 2 &&
    file.connections.some(
      (link) =>
        state.links.includes(link.id) &&
        ((link.a === picked[0] && link.b === picked[1]) ||
          (link.a === picked[1] && link.b === picked[0])),
    );

  return (
    <section className="panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">Mesa de pruebas</p>
          <h2 className="panel-title">Laboratorio</h2>
        </div>
        <p className="panel-help">Elige dos piezas y busca si se sostienen juntas.</p>
      </header>
      {items.length === 0 ? (
        <p className="empty-note">Aún no has recogido pruebas. La escena sigue esperando.</p>
      ) : (
        <div className="lab-grid">
          {items.map((entry) => {
            const linked = file.connections.some(
              (link) => state.links.includes(link.id) && (link.a === entry.id || link.b === entry.id),
            );
            return (
              <article key={entry.id} className={`ev-card ${picked.includes(entry.id) ? 'is-selected' : ''}`}>
                <button type="button" className="ev-select" onClick={() => toggle(entry.id)}>
                  <span className="ev-icon">
                    <EvidenceIcon name={entry.evidence.icon} />
                  </span>
                  <span>
                    <strong>{entry.evidence.name}</strong>
                    <em>{entry.evidence.importance}</em>
                  </span>
                </button>
                <p>{entry.evidence.origin}</p>
                <p className="ev-when">{formatWhen(entry.at)}</p>
                {linked ? (
                  <p className="ev-link">
                    <Link2 size={14} /> En el tablero
                  </p>
                ) : null}
                <button type="button" className="text-btn" onClick={() => setReading(entry)}>
                  Leer ficha
                </button>
              </article>
            );
          })}
        </div>
      )}
      <div className="lab-actions">
        <p>
          {picked.length === 2
            ? already
              ? 'Esa pareja ya tiene un hilo en el tablero.'
              : 'Cuando quieras, comprueba si estas dos piezas se tocan.'
            : 'Selecciona dos pruebas.'}
        </p>
        <button className="btn-gold dark" type="button" disabled={picked.length !== 2} onClick={search}>
          Buscar conexión
        </button>
      </div>
      <Modal
        open={Boolean(reading)}
        kicker="Ficha de laboratorio"
        title={reading?.evidence.name}
        onClose={() => setReading(null)}
      >
        {reading ? <EvidenceBody evidence={reading.evidence} when={formatWhen(reading.at)} /> : null}
      </Modal>
    </section>
  );
}
