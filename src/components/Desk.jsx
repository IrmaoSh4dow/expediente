import { useState } from 'react';
import {
  BookOpen,
  Eye,
  Library,
  FlaskConical,
  LayoutGrid,
  Lightbulb,
  MessageCircle,
  RotateCcw,
  Scale,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatWhen } from '../logic/format.js';
import Accuse from './Accuse.jsx';
import Board from './Board.jsx';
import Dossier from './Dossier.jsx';
import { EvidenceBody } from './EvidenceView.jsx';
import Interrogation from './Interrogation.jsx';
import Lab from './Lab.jsx';
import Modal from './Modal.jsx';
import Scene from './Scene.jsx';
import Suspects from './Suspects.jsx';
import Toasts from './Toasts.jsx';

const TABS = [
  { id: 'scene', label: 'Escena', icon: Eye },
  { id: 'suspects', label: 'Sospechosos', icon: Users },
  { id: 'interrogation', label: 'Interrogatorio', icon: MessageCircle },
  { id: 'lab', label: 'Laboratorio', icon: FlaskConical },
  { id: 'board', label: 'Tablero', icon: LayoutGrid },
  { id: 'accuse', label: 'Acusar', icon: Scale },
];

export default function Desk({ game, play }) {
  const { state, file } = game;
  const [dossier, setDossier] = useState(false);
  const [reading, setReading] = useState(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [hintText, setHintText] = useState('');
  const [resetOpen, setResetOpen] = useState(false);
  const hintsLeft = file.hints.length - state.hintsUsed;

  const openTab = (id) => {
    play('click');
    if (id === 'accuse' && !game.canAccuse) {
      game.pushToast('Primero examina todos los puntos de la escena.', 'paper');
    }
    game.setTab(id);
  };

  const confirmHint = () => {
    const hint = game.requestHint();
    setHintOpen(false);
    if (!hint) return;
    setHintText(hint);
    play('paper');
  };

  return (
    <div className="desk">
      <header className="topbar">
        <div className="brand">
          <p className="brand-kicker">Love Case · {file.meta.number}</p>
          <h1>{file.meta.title}</h1>
        </div>
        <div className="top-actions">
          <button className="icon-btn texted" type="button" onClick={game.backToArchive}>
            <Library size={18} />
            <span>Archivo</span>
          </button>
          <button className="icon-btn" type="button" onClick={game.toggleSound} aria-label={state.sound ? 'Silenciar' : 'Activar sonido'}>
            {state.sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            className="icon-btn"
            type="button"
            onClick={() => (hintsLeft ? setHintOpen(true) : null)}
            disabled={!hintsLeft}
            aria-label="Pedir una intuición"
          >
            <Lightbulb size={18} />
            <span className="badge">{hintsLeft}</span>
          </button>
          <button className="icon-btn texted" type="button" onClick={() => setDossier(true)}>
            <BookOpen size={18} />
            <span>Expediente</span>
            <span className="badge">{state.discovered.length}</span>
          </button>
          <button className="icon-btn" type="button" onClick={() => setResetOpen(true)} aria-label="Reiniciar investigación">
            <RotateCcw size={18} />
          </button>
        </div>
        <div className="progress-wrap">
          <div className="progress-label">
            <span>Investigación {game.progress.value}%</span>
            <span>
              {game.progress.clues} de {game.progress.clueTotal} pistas · {game.progress.asked} preguntas
            </span>
          </div>
          <div className="progress" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${game.progress.value}%` }} />
          </div>
        </div>
      </header>

      <div className="layout">
        <nav className="sidenav" aria-label="Secciones del caso">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const locked = tab.id === 'accuse' && !game.canAccuse;
            return (
              <button
                key={tab.id}
                type="button"
                className={`nav-btn ${state.tab === tab.id ? 'is-active' : ''}`}
                onClick={() => openTab(tab.id)}
                aria-current={state.tab === tab.id ? 'page' : undefined}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
                {locked ? <small>Cerrado</small> : null}
              </button>
            );
          })}
        </nav>
        <main className="desk-main">
          {state.tab === 'scene' && (
            <Scene file={file} state={state} onExamine={(id) => { play('paper'); game.examine(id); }} />
          )}
          {state.tab === 'suspects' && <Suspects file={file} state={state} />}
          {state.tab === 'interrogation' && (
            <Interrogation
              file={file}
              state={state}
              onAsk={(suspectId, questionId) => {
                play('click');
                game.ask(suspectId, questionId);
              }}
            />
          )}
          {state.tab === 'lab' && <Lab file={file} state={state} onConnect={game.connect} />}
          {state.tab === 'board' && <Board file={file} state={state} onNotes={game.setNotes} />}
          {state.tab === 'accuse' && (
            <Accuse
              file={file}
              state={state}
              canAccuse={game.canAccuse}
              onLocked={() => game.setTab('scene')}
              onAccuse={game.accuse}
            />
          )}
        </main>
      </div>

      <Dossier
        file={file}
        open={dossier}
        state={state}
        onClose={() => setDossier(false)}
        onRead={(entry) => {
          setReading(entry);
          setDossier(false);
        }}
      />
      <Modal open={Boolean(reading)} kicker="Del expediente" title={reading?.evidence.name} onClose={() => setReading(null)}>
        {reading ? <EvidenceBody evidence={reading.evidence} when={formatWhen(reading.at)} /> : null}
      </Modal>
      <Modal open={hintOpen} kicker="Una intuición de Luke" title="¿Quieres leerla?" onClose={() => setHintOpen(false)}>
        <p>
          Quedan {hintsLeft} {hintsLeft === 1 ? 'nota' : 'notas'} al margen. Usarla restará puntos a tu
          resolución.
        </p>
        <div className="confirm-actions">
          <button className="btn-ghost light" type="button" onClick={() => setHintOpen(false)}>
            Ahora no
          </button>
          <button className="btn-gold dark" type="button" onClick={confirmHint}>
            Leer la intuición
          </button>
        </div>
      </Modal>
      <Modal open={Boolean(hintText)} kicker="Al margen" title="Intuición" onClose={() => setHintText('')}>
        <p>{hintText}</p>
      </Modal>
      <Modal open={resetOpen} kicker="Reiniciar" title="¿Empezar la investigación de cero?" onClose={() => setResetOpen(false)}>
        <p>Se borrarán las pistas, las notas y la acusación de este expediente. Los demás casos se quedan.</p>
        <div className="confirm-actions">
          <button className="btn-ghost light" type="button" onClick={() => setResetOpen(false)}>
            Cancelar
          </button>
          <button
            className="btn-gold dark"
            type="button"
            onClick={() => {
              setResetOpen(false);
              game.resetCase();
            }}
          >
            Reiniciar
          </button>
        </div>
      </Modal>
      <Toasts toasts={game.toasts} onDismiss={game.dismissToast} />
    </div>
  );
}
