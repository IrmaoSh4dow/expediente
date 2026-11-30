import {
  Clock,
  Feather,
  FileText,
  Fingerprint,
  FlaskConical,
  Image as ImageIcon,
  Mail,
  PenLine,
  Quote,
} from 'lucide-react';

const ICONS = {
  mail: Mail,
  clock: Clock,
  image: ImageIcon,
  fingerprint: Fingerprint,
  flask: FlaskConical,
  quote: Quote,
  file: FileText,
  pen: PenLine,
  feather: Feather,
};

export function EvidenceIcon({ name, size = 18 }) {
  const Icon = ICONS[name] ?? FileText;
  return <Icon size={size} />;
}

export function EvidenceBody({ evidence, when, lead }) {
  if (!evidence) return null;
  return (
    <div className="evidence-read">
      {lead ? <p className="lead">{lead}</p> : null}
      <p>{evidence.description}</p>
      <dl className="fact-list">
        <div>
          <dt>Importancia</dt>
          <dd>{evidence.importance}</dd>
        </div>
        <div>
          <dt>Origen</dt>
          <dd>{evidence.origin}</dd>
        </div>
        {when ? (
          <div>
            <dt>Descubierta</dt>
            <dd>{when}</dd>
          </div>
        ) : null}
        <div>
          <dt>Relación</dt>
          <dd>{evidence.relates}</dd>
        </div>
      </dl>
    </div>
  );
}
