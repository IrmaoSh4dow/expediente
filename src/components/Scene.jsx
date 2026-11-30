import { useState } from 'react';
import { formatWhen } from '../logic/format.js';
import { EvidenceBody } from './EvidenceView.jsx';
import Modal from './Modal.jsx';
import SceneArt from './SceneArt.jsx';

export default function Scene({ file, state, onExamine }) {
  const [active, setActive] = useState(null);
  const evidence = file.evidenceCatalog.find((item) => item.id === active?.evidenceId);
  const found = state.discovered.find((item) => item.id === active?.evidenceId);

  const open = (object) => {
    onExamine(object.id);
    setActive(object);
  };

  return (
    <section className="panel">
      <header className="panel-head">
        <div>
          <p className="letter-kicker">Escena del crimen</p>
          <h2 className="panel-title">
            {file.sceneKind === 'study' ? 'El estudio' : file.sceneKind === 'terrace' ? 'La terraza' : 'Salón de música'}
          </h2>
        </div>
        <p className="panel-help">
          {state.examined.length} de {file.sceneObjects.length} puntos examinados
        </p>
      </header>
      <p className="scene-caption">{file.meta.place} · {file.meta.date} · {file.meta.sceneCaption}</p>
      <div className="stage">
        <SceneArt kind={file.sceneKind} />
        {file.sceneObjects.map((object) => {
          const seen = state.examined.includes(object.id);
          const secret = object.hidden && !seen && !state.nudged;
          return (
            <button
              key={object.id}
              type="button"
              className={`hotspot ${seen ? 'is-found' : ''} ${secret ? 'is-secret' : ''} ${object.hidden ? 'is-hidden' : ''}`}
              style={{ left: `${object.x}%`, top: `${object.y}%` }}
              onClick={() => open(object)}
            >
              <span className="hotspot-ring" />
              <span className="hotspot-label">{secret ? '···' : object.label}</span>
            </button>
          );
        })}
      </div>
      <Modal
        open={Boolean(active)}
        kicker="Pieza del salón"
        title={evidence?.name}
        onClose={() => setActive(null)}
      >
        <EvidenceBody evidence={evidence} lead={active?.lead} when={found ? formatWhen(found.at) : 'Ahora'} />
      </Modal>
    </section>
  );
}
