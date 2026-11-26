import { useEffect, useRef, useState } from 'react'
import GiftBox from './GiftBox.jsx'

export default function Opening({ onOpen }) {
  const [opening, setOpening] = useState(false)
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleClick = () => {
    setOpening(true)
    timer.current = setTimeout(onOpen, 900)
  }

  return (
    <main className="page opening">
      <h1 className="title" aria-label="Happy Diwali">
        {['Happy', 'Diwali'].map((word, w) => (
          <span className="word" key={word} aria-hidden="true">
            {[...word].map((letter, i) => (
              <span
                className="letter"
                key={i}
                style={{ animationDelay: `${0.3 + (w * 5 + i) * 0.12}s` }}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <p className="subtitle">A little surprise is waiting for you</p>
      <button className="gift-button" onClick={handleClick} disabled={opening}>
        <GiftBox open={opening} />
        <span className="hint">{opening ? 'Opening…' : 'Tap the gift'}</span>
      </button>
    </main>
  )
}
