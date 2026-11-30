import { Calendar, MapPin, Shield } from 'lucide-react';

export default function Intro({ file, onBegin }) {
  const { meta } = file;
  return (
    <div className="intro-screen">
      <article className="folder">
        <p className="folder-stamp">Confidencial</p>
        <p className="letter-kicker">Expediente {meta.number}</p>
        <h1 className="folder-title">{meta.title}</h1>
        <p className="folder-place">{meta.place}</p>
        <dl className="meta-grid">
          <div>
            <dt>
              <Calendar size={14} /> Fecha
            </dt>
            <dd>{meta.date}</dd>
          </div>
          <div>
            <dt>
              <MapPin size={14} /> Lugar
            </dt>
            <dd>{meta.place}</dd>
          </div>
          <div>
            <dt>
              <Shield size={14} /> Dificultad
            </dt>
            <dd>{meta.difficulty}</dd>
          </div>
          <div>
            <dt>Detective</dt>
            <dd>{meta.detective}</dd>
          </div>
        </dl>
        <p className="folder-body">{meta.summary}</p>
        <aside className="victim-box">
          <p className="letter-kicker">Persona afectada</p>
          <h2>{meta.victim.name}</h2>
          <p>{meta.victim.note}</p>
        </aside>
        <button className="btn-gold dark" type="button" onClick={onBegin}>
          Comenzar el caso
        </button>
      </article>
    </div>
  );
}
