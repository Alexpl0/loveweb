import { useState, useEffect } from 'react';
import { site } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import './Counter.css';

// Diferencia calendario-correcta entre dos fechas (from < to)
function diffParts(from, to) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  let hours = to.getHours() - from.getHours();
  let minutes = to.getMinutes() - from.getMinutes();
  let seconds = to.getSeconds() - from.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }
  if (minutes < 0) {
    minutes += 60;
    hours--;
  }
  if (hours < 0) {
    hours += 24;
    days--;
  }
  if (days < 0) {
    const diasMesPrevio = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
    days += diasMesPrevio;
    months--;
  }
  if (months < 0) {
    months += 12;
    years--;
  }
  return { years, months, days, hours, minutes, seconds };
}

export default function Counter() {
  const { ref, visible } = useReveal();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const inicio = new Date(`${site.fechaInicio}T00:00:00`);
  const juntos = diffParts(inicio, now);

  const stats = [
    { n: juntos.years, l: 'anos' },
    { n: juntos.months, l: 'meses' },
    { n: juntos.days, l: 'dias' },
    { n: juntos.hours, l: 'horas' },
    { n: juntos.minutes, l: 'min' },
    { n: juntos.seconds, l: 'seg' },
  ];

  // Cuenta regresiva opcional (solo si definiste site.proximoEvento)
  let countdown = null;
  if (site.proximoEvento?.fecha) {
    const target = new Date(`${site.proximoEvento.fecha}T00:00:00`);
    const ms = target - now;
    if (ms > 0) {
      const dias = Math.ceil(ms / 86400000);
      countdown = { dias, titulo: site.proximoEvento.titulo, llego: false };
    } else {
      countdown = { titulo: site.proximoEvento.titulo, llego: true };
    }
  }

  return (
    <section ref={ref} className={`counter island ${visible ? 'in' : ''}`} id="contadores">
      <div className="container container--narrow section-title">
        <p className="eyebrow">el tiempo contigo</p>
        <h2>Llevamos juntos...</h2>
      </div>

      <div className="container container--narrow">
        <div className="counter__grid">
          {stats.map((s) => (
            <div key={s.l} className="stat">
              <span className="stat__n">{s.n}</span>
              <span className="stat__l">{s.l}</span>
            </div>
          ))}
        </div>

        {countdown && (
          <div className="countdown">
            {countdown.llego ? (
              <p className="countdown__txt">¡Hoy es el dia: {countdown.titulo}! 🎉</p>
            ) : (
              <p className="countdown__txt">
                Faltan <strong>{countdown.dias}</strong> dias para{' '}
                <strong>{countdown.titulo}</strong>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
