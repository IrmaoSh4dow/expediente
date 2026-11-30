import { X } from 'lucide-react';
import { formatWhen } from '../logic/format.js';
import { EvidenceIcon } from './EvidenceView.jsx';

export default function Dossier({ file, open, state, onClose, onRead }) {
  if (!open) return null;
  const items = state.discovered
    .map((entry) => ({ ...entry, evidence: file.getEvidence(entry.id) }))
    .filter((entry) => entry.evidence);

  return (
    <div className="dossier-back" onClick={onClose} role="presentation">
      <aside className="dossier" onClick={(event) => event.stopPropagation()} aria-label="Expediente">
        <header>
          <div>
            <p className="letter-kicker">Expediente {file.meta.number}</p>
            <h2>Notas recogidas</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar expediente">
            <X size={18} />
          </button>
        </header>
        {items.length === 0 ? (
          <p className="empty-note">El expediente está en blanco. La primera pista vive en la escena.</p>
        ) : (
          <ul className="dossier-list">
            {items.map((entry) => (
              <li key={entry.id}>
                <button type="button" onClick={() => onRead(entry)}>
                  <EvidenceIcon name={entry.evidence.icon} />
                  <span>
                    <strong>{entry.evidence.name}</strong>
                    <em>
                      {entry.evidence.importance} · {formatWhen(entry.at)}
                    </em>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
