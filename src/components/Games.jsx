import { useState, useCallback } from 'react';
import { preguntas, thisOrThat, palabrasCarino, dateIdeas, romanticQuotes } from '../data/games';
import { useReveal } from '../hooks/useReveal';
import './Games.css';

/* ─────────────────────────────────────────────
   Tab definitions
───────────────────────────────────────────── */
const TABS = [
  { id: 'preguntas',  label: 'Para pensar',     emoji: '💭' },
  { id: 'thisorthat', label: '¿Esto o esto?',   emoji: '🤔' },
  { id: 'ahorcado',   label: 'Ahorcado',         emoji: '🖊️' },
  { id: 'ruleta',     label: 'Ruleta de citas',  emoji: '🎲' },
  { id: 'frase',      label: 'Una frase',        emoji: '✨' },
];

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function Games() {
  const { ref, visible } = useReveal();
  const [activeTab, setActiveTab] = useState('preguntas');

  return (
    <section ref={ref} className={`games island ${visible ? 'in' : ''}`} id="juegos">
      <div className="container container--narrow section-title">
        <p className="eyebrow">juguemos un rato</p>
        <h2>Preguntas y juegos</h2>
      </div>

      {/* Pill tabs */}
      <div className="container container--narrow">
        <div className="games__tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`games__tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="games__tab-emoji">{tab.emoji}</span>
              <span className="games__tab-label">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Panel */}
      <div className="container container--narrow">
        <div className="games__panel" key={activeTab}>
          {activeTab === 'preguntas'  && <PanelPreguntas />}
          {activeTab === 'thisorthat' && <PanelThisOrThat />}
          {activeTab === 'ahorcado'   && <PanelAhorcado />}
          {activeTab === 'ruleta'     && <PanelRuleta />}
          {activeTab === 'frase'      && <PanelFrase />}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Panel: Preguntas para pensar
───────────────────────────────────────────── */
function PanelPreguntas() {
  const [reveladas, setReveladas] = useState(() => new Set());
  const revelar = (i) => setReveladas((prev) => new Set(prev).add(i));

  return (
    <div className="games__questions">
      {preguntas.map((q, i) => (
        <button
          key={i}
          className={`qcard ${reveladas.has(i) ? 'is-open' : ''}`}
          onClick={() => revelar(i)}
        >
          {reveladas.has(i) ? q : <span className="qcard__cta">Toca para revelar</span>}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Panel: This or That
   Ella elige primero → se revela mi elección
───────────────────────────────────────────── */
const TOT_REACTIONS_MATCH    = ['¡Coincidimos! 💛', '¡Igual que yo! 🥹', '¡Somos lo mismo! ✨'];
const TOT_REACTIONS_MISMATCH = ['Los opuestos se atraen 😏', 'Qué interesante... 👀', 'Ahí está lo divertido 😄', 'Para eso nos complementamos 🤝'];

function PanelThisOrThat() {
  const [elecciones, setElecciones] = useState({});

  const elegir = (i, lado) =>
    setElecciones((prev) => ({ ...prev, [i]: lado }));

  return (
    <div className="games__tot">
      {thisOrThat.map((par, i) => {
        const herChoice = elecciones[i];
        const revealed  = !!herChoice;
        const match     = herChoice === par.myChoice;

        const reaction = revealed
          ? match
            ? TOT_REACTIONS_MATCH[i % TOT_REACTIONS_MATCH.length]
            : TOT_REACTIONS_MISMATCH[i % TOT_REACTIONS_MISMATCH.length]
          : null;

        return (
          <div key={i} className="tot">
            <div className="tot__row">
              {/* Opción A */}
              <button
                className={`tot__opt
                  ${herChoice === 'a' ? 'is-chosen' : ''}
                  ${revealed && par.myChoice === 'a' ? 'is-mine' : ''}
                  ${revealed && herChoice === 'a' && par.myChoice === 'a' ? 'is-match' : ''}
                `}
                onClick={() => !revealed && elegir(i, 'a')}
                disabled={revealed}
              >
                {par.a}
                {revealed && par.myChoice === 'a' && (
                  <span className="tot__mine-badge">yo también</span>
                )}
              </button>

              <span className="tot__o">o</span>

              {/* Opción B */}
              <button
                className={`tot__opt
                  ${herChoice === 'b' ? 'is-chosen' : ''}
                  ${revealed && par.myChoice === 'b' ? 'is-mine' : ''}
                  ${revealed && herChoice === 'b' && par.myChoice === 'b' ? 'is-match' : ''}
                `}
                onClick={() => !revealed && elegir(i, 'b')}
                disabled={revealed}
              >
                {par.b}
                {revealed && par.myChoice === 'b' && (
                  <span className="tot__mine-badge">yo también</span>
                )}
              </button>
            </div>

            {reaction && (
              <span className="tot__reaccion">{reaction}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Panel: Ahorcado
───────────────────────────────────────────── */
const KEYBOARD_ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L','Ñ'],
  ['Z','X','C','V','B','N','M'],
];
const MAX_WRONG = 6;

function pickRandom(arr, exclude = '') {
  const pool = arr.filter((w) => w !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

function PanelAhorcado() {
  const [word,     setWord]     = useState(() => pickRandom(palabrasCarino));
  const [guessed,  setGuessed]  = useState(() => new Set());

  const wrong = [...guessed].filter((l) => !word.includes(l)).length;
  const won   = word.split('').every((l) => guessed.has(l));
  const lost  = wrong >= MAX_WRONG;
  const over  = won || lost;

  const guess = useCallback(
    (letter) => {
      if (over || guessed.has(letter)) return;
      setGuessed((prev) => new Set(prev).add(letter));
    },
    [over, guessed]
  );

  const reset = () => {
    setWord(pickRandom(palabrasCarino, word));
    setGuessed(new Set());
  };

  return (
    <div className="hangman">
      <HangmanFigure wrong={wrong} />

      <div className="hm__word">
        {word.split('').map((l, i) => (
          <span key={i} className={`hm__letter ${guessed.has(l) ? 'is-revealed' : ''}`}>
            {guessed.has(l) ? l : '_'}
          </span>
        ))}
      </div>

      {over ? (
        <div className="hm__result">
          {won
            ? <p className="hm__result-msg hm__result-msg--win">¡Lo adivinaste! 💛 Era <strong>{word}</strong></p>
            : <p className="hm__result-msg hm__result-msg--lose">Era <strong>{word}</strong> 🥺 ¡La próxima!</p>
          }
          <button className="hm__btn" onClick={reset}>Otra palabra</button>
        </div>
      ) : (
        <>
          <div className="hm__keyboard">
            {KEYBOARD_ROWS.map((row, ri) => (
              <div key={ri} className="hm__row">
                {row.map((letter) => {
                  const isGuessed = guessed.has(letter);
                  const isWrong   = isGuessed && !word.includes(letter);
                  const isRight   = isGuessed && word.includes(letter);
                  return (
                    <button
                      key={letter}
                      className={`hm__key ${isWrong ? 'is-wrong' : ''} ${isRight ? 'is-right' : ''}`}
                      onClick={() => guess(letter)}
                      disabled={isGuessed}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="hm__hint">
            {MAX_WRONG - wrong} {MAX_WRONG - wrong === 1 ? 'intento' : 'intentos'} restantes
          </p>
        </>
      )}
    </div>
  );
}

function HangmanFigure({ wrong }) {
  return (
    <svg className="hm__svg" viewBox="0 0 160 180" aria-label={`${wrong} errores`}>
      <line x1="20" y1="170" x2="140" y2="170" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="170" x2="60"  y2="10"  strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="10"  x2="110" y2="10"  strokeWidth="4" strokeLinecap="round" />
      <line x1="110" y1="10" x2="110" y2="30"  strokeWidth="4" strokeLinecap="round" />
      {wrong >= 1 && <circle cx="110" cy="45" r="14" strokeWidth="3" fill="none" />}
      {wrong >= 2 && <line x1="110" y1="59"  x2="110" y2="110" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 3 && <line x1="110" y1="75"  x2="88"  y2="95"  strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 4 && <line x1="110" y1="75"  x2="132" y2="95"  strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 5 && <line x1="110" y1="110" x2="88"  y2="135" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 6 && <line x1="110" y1="110" x2="132" y2="135" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Panel: Ruleta de Citas
───────────────────────────────────────────── */
const DATE_CATEGORIES = ['todas', 'romántico', 'aventura', 'relax', 'foodie', 'sorpresa'];
const CAT_EMOJIS = {
  todas: '🎲', romántico: '🌹', aventura: '🗺️', relax: '🛁', foodie: '🌮', sorpresa: '🎁',
};

function PanelRuleta() {
  const [selected, setSelected] = useState('todas');
  const [plan,     setPlan]     = useState(null);
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setPlan(null);
    const pool = selected === 'todas' ? dateIdeas : dateIdeas.filter((d) => d.category === selected);
    setTimeout(() => {
      setPlan(pool[Math.floor(Math.random() * pool.length)]);
      setSpinning(false);
    }, 900);
  };

  return (
    <div className="dr">
      <div className="dr__filters">
        {DATE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`dr__filter ${selected === cat ? 'is-active' : ''}`}
            onClick={() => { setSelected(cat); setPlan(null); }}
          >
            {CAT_EMOJIS[cat]} {cat}
          </button>
        ))}
      </div>

      <button className={`dr__spin ${spinning ? 'is-spinning' : ''}`} onClick={spin}>
        {spinning ? 'Girando...' : '¡Girar la ruleta!'}
      </button>

      {plan && (
        <div className="dr__card">
          <span className="dr__card-emoji">{plan.emoji}</span>
          <p className="dr__card-cat">{plan.category}</p>
          <h4 className="dr__card-title">{plan.idea}</h4>
          <p className="dr__card-details">{plan.details}</p>
          <button className="dr__again" onClick={spin}>Otra idea ↺</button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Panel: Frase romántica
───────────────────────────────────────────── */
function PanelFrase() {
  const [index,    setIndex]    = useState(() => Math.floor(Math.random() * romanticQuotes.length));
  const [flipping, setFlipping] = useState(false);

  const next = () => {
    if (flipping) return;
    setFlipping(true);
    setTimeout(() => {
      setIndex((prev) => {
        let n;
        do { n = Math.floor(Math.random() * romanticQuotes.length); } while (n === prev);
        return n;
      });
      setFlipping(false);
    }, 300);
  };

  const quote = romanticQuotes[index];

  return (
    <div className="qc">
      <div className={`qc__card ${flipping ? 'is-flipping' : ''}`}>
        <span className="qc__marks">"</span>
        <p className="qc__text">{quote.text}</p>
        <p className="qc__author">— {quote.author}</p>
      </div>
      <button className="qc__btn" onClick={next}>Otra frase ✨</button>
    </div>
  );
}