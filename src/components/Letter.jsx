import { useState } from 'react';
import { letter } from '../data/letter';
import { site } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import './Letter.css';

export default function Letter() {
  const { ref, visible } = useReveal();
  const [open, setOpen] = useState(false);

  return (
    <section ref={ref} className={`letter island ${visible ? 'in' : ''}`} id="carta">
      <div className="container container--narrow section-title">
        <p className="eyebrow">algo que quería decirte</p>
        <h2>Una carta para ti</h2>
      </div>

      <div className="container container--narrow">
        {!open ? (
          <button
            className="envelope"
            onClick={() => setOpen(true)}
            aria-label="Abrir carta"
          >
            <span className="envelope__lid"  aria-hidden="true" />
            <span className="envelope__pocket" aria-hidden="true" />
            <span className="envelope__heart" aria-hidden="true">♥</span>
            <span className="envelope__hint">Toca para abrir</span>
          </button>
        ) : (
          <article className="letter__paper">
            <p className="letter__saludo">{letter.saludo}</p>

            {letter.parrafos.map((p, i) => (
              <p key={i} className="letter__p">{p}</p>
            ))}

            {letter.postdata && (
              <p className="letter__p letter__postdata">{letter.postdata}</p>
            )}

            <p className="letter__despedida">{letter.despedida}</p>
            <span className="letter__firma">{site.tuNombre}</span>
          </article>
        )}
      </div>
    </section>
  );
}