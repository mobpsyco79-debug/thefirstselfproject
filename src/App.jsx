import { useState } from 'react'
import Fireworks from './components/Fireworks.jsx'
import Opening from './components/Opening.jsx'
import Wishes from './components/Wishes.jsx'

export default function App() {
  const [page, setPage] = useState('opening')

  const goTo = (next) => {
    setPage(next)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Fireworks intensity={page === 'opening' ? 1 : 0.45} />
      {page === 'opening' ? (
        <Opening onOpen={() => goTo('wishes')} />
      ) : (
        <Wishes onBack={() => goTo('opening')} />
      )}
      <Diyas />
    </>
  )
}

function Diyas() {
  return (
    <div className="diyas" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <div className="diya" key={i}>
          <span className="flame" style={{ animationDelay: `${i * 0.17}s` }} />
          <span className="bowl" />
        </div>
      ))}
    </div>
  )
}
