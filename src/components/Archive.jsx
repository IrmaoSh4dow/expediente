import { caseFiles } from '../data/case/index.js';

function statusOf(slice) {
  if (!slice) return 'Sin abrir';
  if (slice.result?.solved && slice.result.perfect) return 'Resuelto';
  if (slice.result?.solved) return 'Cerrado';
  if (slice.result) return 'Pendiente';
  return 'En curso';
}

export default function Archive({ saves, onOpen }) {
  return (
    <div className="archive-screen">
      <header className="archive-head">
        <p className="letter-kicker">Archivo de Villa Serena</p>
        <h1>Diez expedientes</h1>
        <p>
          Cada carpeta tiene su propia noche y su propio responsable. Abrir una no revela las demás.
        </p>
      </header>
      <div className="archive-grid">
        {caseFiles.map((file, index) => {
          const status = statusOf(saves[file.id]);
          return (
            <button key={file.id} type="button" className="archive-card" onClick={() => onOpen(file.id)}>
              <span className="archive-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="archive-number">{file.meta.number}</span>
              <strong>{file.meta.title}</strong>
              <em>
                {file.meta.date} · {file.meta.place}
              </em>
              <small className={`archive-status is-${status.toLowerCase().replace(' ', '-')}`}>{status}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
