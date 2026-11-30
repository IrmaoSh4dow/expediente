import { useEffect, useState } from 'react';

export default function Cinematic({ file, destination, onDone }) {
  const [ready, setReady] = useState(false);
  const enteringCase = destination === 'intro' && file;

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(onDone, reduce ? 700 : 3400);
    const show = setTimeout(() => setReady(true), 500);
    return () => {
      clearTimeout(timer);
      clearTimeout(show);
    };
  }, [onDone]);

  return (
    <div className="cine">
      <div className="cine-line" />
      <p className="cine-kicker">{enteringCase ? 'Se abre un expediente' : 'El archivo de la casa'}</p>
      <h2>Confidencial</h2>
      {enteringCase ? (
        <>
          <p className="cine-num">{file.meta.number}</p>
          <p className="cine-sub">{file.meta.title}</p>
        </>
      ) : (
        <p className="cine-sub">Diez carpetas. Un responsable distinto en cada una.</p>
      )}
      {ready ? (
        <button className="btn-ghost" type="button" onClick={onDone}>
          Entrar
        </button>
      ) : null}
    </div>
  );
}
