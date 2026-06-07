import { useState } from 'react';
import { reasons } from '../data/reasons';
import { useReveal } from '../hooks/useReveal';
import './Reasons.css';

export default function Reasons() {
  const { ref, visible } = useReveal();
  const [flipped, setFlipped] = useState(() => new Set());

  const toggle = (i) =>
    setFlipped((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section ref={ref} className={`reasons island ${visible ? 'in' : ''}`} id="razones">
      <div className="container container--narrow section-title">
        <p className="eyebrow">podria seguir...</p>
        <h2>Razones por las que te amo</h2>
        <p className="reasons__intro">
          Podria hacer una lista infinita, pero aqui van algunas...
        </p>
      </div>

      <div className="container">
        <div className="reasons__grid">
          {reasons.map((r, i) => (
            <button
              key={i}
              className={`reason ${flipped.has(i) ? 'is-flipped' : ''}`}
              onClick={() => toggle(i)}
              aria-pressed={flipped.has(i)}
            >
              <span className="reason__inner">
                <span className="reason__face reason__front">
                  <span className="reason__emoji" aria-hidden="true">{r.emoji ?? '💗'}</span>
                  <span className="reason__titulo">{r.titulo}</span>
                </span>
                <span className="reason__face reason__back">
                  <span>{r.detalle}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
