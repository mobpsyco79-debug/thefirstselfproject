import { useEffect, useState } from 'react'
import GiftBox from './GiftBox.jsx'
import { content } from '../content.js'

export default function Wishes({ onBack }) {
  const [active, setActive] = useState(null)
  const [read, setRead] = useState([])
  const letter = active === null ? null : content.letters[active]

  const openLetter = (i) => {
    setActive(i)
    setRead((list) => (list.includes(i) ? list : [...list, i]))
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <main className="page wishes">
      <GiftBox open />
      <h2 className="wish-title">Happy Diwali, {content.friendName}!</h2>
      <p className="wish-text">{content.wish}</p>

      <h3 className="memories-title">Letters full of memories</h3>
      <div className="letters">
        {content.letters.map((item, i) => (
          <button
            key={i}
            className={`envelope ${read.includes(i) ? 'is-read' : ''}`}
            style={{ animationDelay: `${0.4 + i * 0.15}s` }}
            onClick={() => openLetter(i)}
          >
            <span className="seal">✦</span>
            <span className="envelope-title">{item.title}</span>
          </button>
        ))}
      </div>

      <p className="sign">With love, {content.yourName}</p>
      <button className="back" onClick={onBack}>Back to the start</button>

      {letter && (
        <div className="overlay" onClick={() => setActive(null)}>
          <div
            className="paper"
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 id="letter-title">{letter.title}</h4>
            {letter.photo && <img src={letter.photo} alt={letter.title} />}
            <p>{letter.text}</p>
            <button autoFocus onClick={() => setActive(null)}>Close letter</button>
          </div>
        </div>
      )}
    </main>
  )
}
