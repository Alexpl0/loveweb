import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import './EasterEggs.css';

const mensajesBoton = [
  'Te dije que no... 👀',
  'Sigues aqui, eh? Me gusta eso de ti 😄',
  'Ok, ya que insistes: te amo 💛',
];

export default function EasterEggs() {
  const { ref, visible } = useReveal();
  const [pressed, setPressed] = useState(0);
  const [respondio, setRespondio] = useState(false);

  return (
    <section ref={ref} className={`eggs island ${visible ? 'in' : ''}`} id="extras">
      <div className="container container--narrow section-title">
        <p className="eyebrow">solo por diversion</p>
        <h2>Cosas que no debias ver 🤫</h2>
      </div>

      <div className="container container--narrow eggs__wrap">
        <div className="egg">
          <button
            className="btn btn-ghost"
            onClick={() => setPressed((p) => Math.min(p + 1, mensajesBoton.length))}
          >
            No presiones este boton
          </button>
          {pressed > 0 && (
            <p className="egg__msg" key={pressed}>
              {mensajesBoton[pressed - 1]}
            </p>
          )}
        </div>

        <div className="egg">
          {!respondio ? (
            <>
              <p className="egg__pregunta">¿Quieres salir conmigo otra vez?</p>
              <div className="egg__btns">
                <button className="btn btn-primary" onClick={() => setRespondio(true)}>
                  Si
                </button>
                <button className="btn btn-primary" onClick={() => setRespondio(true)}>
                  Si, pero mas fuerte
                </button>
              </div>
            </>
          ) : (
            <p className="egg__si">¡Sabia que dirias que si! 💛 Nos vemos pronto.</p>
          )}
        </div>
      </div>
    </section>
  );
}
